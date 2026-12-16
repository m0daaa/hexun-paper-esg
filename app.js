/* ==========================================================================
   HEXUN PAPER 禾循紙業 — Interactions v2 (index.html + data.html)
   Zero dependencies. Every module guards on its own elements.
   ========================================================================== */
(function () {
  "use strict";

  const D = window.HEXUN_DATA || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const fmt = (n, dec = 0) => Number(n).toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec });
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  let scrollLocks = 0;
  const lockScroll = (on) => {
    scrollLocks = Math.max(0, scrollLocks + (on ? 1 : -1));
    document.documentElement.style.overflow = scrollLocks ? "hidden" : "";
  };

  /* ---------------- 1. Header, progress ---------------- */
  const header = $("#siteHeader");
  const bar = $("#progressBar");
  const isDataPage = document.body.classList.contains("page-data");
  let lastY = window.scrollY;
  const scrollFns = [];
  function onScroll() {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (bar) bar.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
    if (header && !document.documentElement.classList.contains("menu-open")) {
      if (!isDataPage) header.classList.toggle("is-solid", y > 40);
      const hide = y > 640 && y > lastY + 4;
      const show = y < lastY - 4 || y < 640;
      if (hide) { header.classList.add("is-hidden"); document.body.classList.add("header-hidden"); }
      else if (show) { header.classList.remove("is-hidden"); document.body.classList.remove("header-hidden"); }
    }
    lastY = y;
    scrollFns.forEach((fn) => fn(y));
  }
  let ticking = false;
  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { onScroll(); ticking = false; });
  }, { passive: true });

  /* ---------------- 2. Menu ---------------- */
  const menuBtn = $("#menuBtn");
  const menu = $("#menu");
  function setMenu(open) {
    if (!menuBtn || !menu) return;
    const was = document.documentElement.classList.contains("menu-open");
    if (was === open) return;
    document.documentElement.classList.toggle("menu-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    const label = $("#menuLabel");
    if (label) label.textContent = open ? "CLOSE" : "INDEX";
    if (open && header) header.classList.remove("is-hidden");
    lockScroll(open);
  }
  if (menuBtn && menu) {
    menuBtn.addEventListener("click", () => setMenu(!document.documentElement.classList.contains("menu-open")));
    $$("a", menu).forEach((a) => a.addEventListener("click", () => setMenu(false)));
  }

  /* ---------------- 3. Reveal & counters ---------------- */
  function countUp(el) {
    const target = parseFloat(el.dataset.count);
    const dec = parseInt(el.dataset.dec || "0", 10);
    if (reduceMotion || isNaN(target)) { el.textContent = fmt(target, dec); return; }
    const dur = 1400;
    const t0 = performance.now();
    const step = (t) => {
      const p = clamp((t - t0) / dur, 0, 1);
      const e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(target * e, dec);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  const revealTargets = $$(".reveal, .reveal-mask, .bridge, .stack");
  const counters = $$("[data-count]");
  if ("IntersectionObserver" in window) {
    // A fully clipped title may never report as intersecting, so masked titles
    // are revealed through their parent element instead.
    const watch = new Map(); // observed element -> elements to reveal
    revealTargets.forEach((el) => {
      const t = el.classList.contains("reveal-mask") ? el.parentElement : el;
      if (!watch.has(t)) watch.set(t, []);
      watch.get(t).push(el);
    });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        watch.get(en.target).forEach((el) => el.classList.add("is-in"));
        io.unobserve(en.target);
      });
    }, { threshold: 0.05, rootMargin: "0px 0px -6% 0px" });
    watch.forEach((_, t) => io.observe(t));
    const cio = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        countUp(en.target);
        cio.unobserve(en.target);
      });
    }, { threshold: 0.6 });
    counters.forEach((el) => cio.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add("is-in"));
  }

  /* ---------------- 4. Side index (desktop) ---------------- */
  const side = $("#sideIndex");
  const chapters = $$("[data-chapter]");
  if (side && chapters.length && "IntersectionObserver" in window) {
    const links = $$("a", side);
    const inView = new Set();
    const sio = new IntersectionObserver((entries) => {
      entries.forEach((en) => (en.isIntersecting ? inView.add(en.target) : inView.delete(en.target)));
      const cur = chapters.find((c) => inView.has(c));
      links.forEach((a) => a.classList.toggle("is-active", !!cur && a.getAttribute("href") === "#" + cur.id));
      side.classList.toggle("on-dark-bg", !!cur && cur.hasAttribute("data-dark"));
    }, { rootMargin: "-50% 0px -50% 0px" });
    chapters.forEach((c) => sio.observe(c));
    scrollFns.push((y) => {
      const end = document.documentElement.scrollHeight - window.innerHeight * 1.6;
      side.classList.toggle("is-visible", y > window.innerHeight * 0.8 && y < end);
    });
  }

  /* ---------------- 5. Detail sheet ---------------- */
  const sheet = $("#sheet");
  let sheetReturn = null;
  function openSheet({ eyebrow = "", title = "", html = "" }, trigger) {
    if (!sheet) return;
    $("#sheetEyebrow").textContent = eyebrow;
    $("#sheetTitle").textContent = title;
    $("#sheetBody").innerHTML = html;
    sheetReturn = trigger || document.activeElement;
    sheet.classList.add("is-open");
    sheet.setAttribute("aria-hidden", "false");
    const panel = $(".sheet__panel", sheet);
    panel.scrollTop = 0;
    lockScroll(true);
    setTimeout(() => panel.focus({ preventScroll: true }), 60);
  }
  function closeSheet() {
    if (!sheet || !sheet.classList.contains("is-open")) return;
    sheet.classList.remove("is-open");
    sheet.setAttribute("aria-hidden", "true");
    lockScroll(false);
    if (sheetReturn && sheetReturn.focus) sheetReturn.focus({ preventScroll: true });
  }
  if (sheet) {
    $$("[data-close]", sheet).forEach((el) => el.addEventListener("click", closeSheet));
    // swipe-down to close on touch devices
    const panel = $(".sheet__panel", sheet);
    let startY = null;
    panel.addEventListener("touchstart", (e) => { startY = panel.scrollTop <= 0 ? e.touches[0].clientY : null; }, { passive: true });
    panel.addEventListener("touchend", (e) => {
      if (startY !== null && e.changedTouches[0].clientY - startY > 90) closeSheet();
      startY = null;
    }, { passive: true });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    closeSheet();
    setMenu(false);
  });

  /* ---------------- 6. 01 Cycle cards ---------------- */
  const track = $("#cycleTrack");
  const hs = $("#cycleHs");
  if (track && D.cycleSteps) {
    track.innerHTML = D.cycleSteps.map((s, i) => `
      <button type="button" class="step${i === 3 ? " step--hot" : ""}" data-step="${i}" aria-label="第 ${s.num} 段：${esc(s.name)}，查看重點">
        <span class="step__top"><span>STEP ${s.num}</span><span class="step__pillar">${esc(s.pillar)}</span></span>
        ${i === 3 ? '<span class="step__hot" aria-hidden="true">碳排熱點 <b>95%</b></span>' : ""}
        <span class="step__num" aria-hidden="true">${s.num}</span>
        <span class="step__name">${esc(s.name)}</span>
        <span class="step__sub">${esc(s.sub)}</span>
        <span class="step__plant"><span>${esc(s.plant)}</span><span class="plus" aria-hidden="true"></span></span>
      </button>`).join("");

    track.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-step]");
      if (!btn) return;
      const s = D.cycleSteps[+btn.dataset.step];
      openSheet({
        eyebrow: `STEP ${s.num} · ${s.pillar}`,
        title: `${s.name}｜${s.sub}`,
        html: `<div class="tagrow"><span class="tag tag--forest">${esc(s.plant)}</span></div>
               <p>${esc(s.desc)}</p>
               <p class="label">Key controls</p>
               <ul class="sheet__list">${s.issues.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`,
      }, btn);
    });

    const idxEl = $("#cycleIdx");
    const barEl = $("#cycleBar");
    const total = D.cycleSteps.length;
    const setIdx = (i) => {
      i = clamp(i, 0, total - 1);
      if (idxEl) idxEl.textContent = String(i + 1).padStart(2, "0");
      if (barEl) barEl.style.transform = `translateX(${i * 100}%)`;
    };
    track.addEventListener("scroll", () => {
      if (hs.classList.contains("is-pinned")) return;
      const card = track.firstElementChild;
      if (!card) return;
      const w = card.getBoundingClientRect().width + 12;
      setIdx(Math.round(track.scrollLeft / w));
    }, { passive: true });

    // desktop: pin and translate horizontally with vertical scroll
    const mq = window.matchMedia("(min-width: 1024px)");
    let dist = 0;
    const measure = () => {
      const pinned = mq.matches && !reduceMotion;
      hs.classList.toggle("is-pinned", pinned);
      const cue = $(".hs__meta > span:last-child", hs);
      if (cue) cue.textContent = pinned ? "SCROLL ↓" : "SWIPE →";
      if (!pinned) { hs.style.removeProperty("--hs-h"); track.style.transform = ""; return; }
      track.style.transform = "";
      dist = Math.max(0, track.scrollWidth - window.innerWidth);
      hs.style.setProperty("--hs-h", `${dist + window.innerHeight}px`);
      update(window.scrollY);
    };
    const update = (y) => {
      if (!hs.classList.contains("is-pinned")) return;
      const top = hs.getBoundingClientRect().top + y;
      const p = dist ? clamp((y - top) / dist, 0, 1) : 0;
      track.style.transform = `translate3d(${-p * dist}px,0,0)`;
      setIdx(Math.round(p * (total - 1)));
    };
    scrollFns.push(update);
    mq.addEventListener ? mq.addEventListener("change", measure) : mq.addListener(measure);
    let rt;
    window.addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(measure, 150); });
    window.addEventListener("load", measure);
    measure();
  }

  /* ---------------- 7. 02 Carbon fee scenarios ---------------- */
  const feeSeg = $("#feeSeg");
  if (feeSeg && D.carbonScenarios) {
    const S = D.carbonScenarios;
    const shortName = { general: "一般費率（未達標）", rateB: "優惠 B｜未獲高碳洩漏", current: "優惠 B＋高碳洩漏 第一期", phase2: "高碳洩漏 第二期" };
    const base = S.find((s) => s.id === "current").amount; // 224
    const maxV = Math.max(...S.map((s) => s.amount));
    const numEl = $("#feeNum");
    let shown = base;

    feeSeg.innerHTML = S.map((s) => `
      <button type="button" class="seg__btn" role="tab" data-fee="${s.id}"><b>${esc(s.code.split("｜")[0])}</b>${esc(shortName[s.id] || s.name)}</button>`).join("");
    const barsWrap = $("#feeBars");
    barsWrap.insertAdjacentHTML("beforeend", S.map((s) => `
      <div class="bar${s.danger ? " is-danger" : ""}" data-fee="${s.id}">
        <div class="bar__meta"><span>${esc(s.code.split("｜")[0])} ${esc(shortName[s.id])}</span><strong>${fmt(s.amount)} 萬</strong></div>
        <div class="bar__track"><div class="bar__fill" style="width:0%"></div></div>
      </div>`).join(""));

    const animateNum = (to) => {
      const from = shown;
      shown = to;
      if (reduceMotion) { numEl.textContent = fmt(to); return; }
      const t0 = performance.now();
      const dur = 900;
      const step = (t) => {
        const p = clamp((t - t0) / dur, 0, 1);
        const e = 1 - Math.pow(1 - p, 4);
        numEl.textContent = fmt(Math.round(from + (to - from) * e));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const select = (id) => {
      const s = S.find((x) => x.id === id) || S[2];
      $$(".seg__btn", feeSeg).forEach((b) => {
        const on = b.dataset.fee === s.id;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-selected", String(on));
      });
      $$(".bar", barsWrap).forEach((b) => {
        b.classList.toggle("is-active", b.dataset.fee === s.id);
        const v = S.find((x) => x.id === b.dataset.fee).amount;
        $(".bar__fill", b).style.width = Math.max(3, (v / maxV) * 100) + "%";
      });
      animateNum(s.amount);
      $("#feeName").textContent = `${s.code}　${s.name}`;
      $("#feeFormula").textContent = `${s.formula} ＝ ${fmt(s.amount)} 萬元／年`;
      $("#feeNote").textContent = s.note;
      const diff = s.amount - base;
      $("#feeDelta").innerHTML = diff === 0
        ? '<span class="chip">現況基準（1.00×）</span>'
        : `<span class="chip${s.danger ? " chip--alert" : ""}">較現況 +${fmt(diff)} 萬／年</span><span class="chip">${(s.amount / base).toFixed(2)}×</span>`;
    };
    feeSeg.addEventListener("click", (e) => { const b = e.target.closest("[data-fee]"); if (b) select(b.dataset.fee); });
    barsWrap.addEventListener("click", (e) => { const b = e.target.closest("[data-fee]"); if (b) select(b.dataset.fee); });
    select("current");
  }

  /* ---------------- 8. 03 NPV simulator (表 25) ---------------- */
  const invR = $("#invRange"), cfR = $("#cfRange"), rateR = $("#rateRange");
  if (invR && cfR && rateR) {
    const presets = $$(".preset");
    const paint = (el) => { const p = ((el.value - el.min) / (el.max - el.min)) * 100; el.style.setProperty("--fill", p + "%"); };
    const update = () => {
      const I = parseFloat(invR.value);          // 億元
      const CF = parseFloat(cfR.value);          // 萬元／年
      const r = parseFloat(rateR.value) / 100;
      const n = 10;
      const af = (1 - Math.pow(1 + r, -n)) / r;  // annuity factor
      const npv = (CF / 10000) * af - I;
      const payback = I / (CF / 10000);
      const breakeven = (I / af) * 10000;
      $("#invVal").textContent = I.toFixed(1) + " 億元";
      $("#cfVal").textContent = fmt(Math.round(CF)) + " 萬元";
      $("#rateVal").textContent = (r * 100).toFixed(1) + "%";
      const out = $("#npvOut");
      out.innerHTML = `${npv >= 0 ? "+" : "−"}${Math.abs(npv).toFixed(2)}<small>億元</small>`;
      out.className = "calc__npv " + (npv >= 0 ? "is-pos" : "is-neg");
      $("#paybackOut").textContent = payback.toFixed(1) + " 年";
      $("#breakevenOut").textContent = fmt(Math.round(breakeven)) + " 萬";
      $("#verdictOut").textContent = npv >= 0
        ? "財務可行（NPV ≥ 0）：建議 2028–2029 分兩年執行，搭配 5–7 年期綠色授信或 SLL 分攤資本支出。"
        : "保守情境（NPV < 0）：建議先執行低資本支出的節能方案，再依設備商正式報價與實際能源數據逐案評估。";
      [invR, cfR, rateR].forEach(paint);
    };
    [invR, cfR, rateR].forEach((el) => el.addEventListener("input", () => { presets.forEach((b) => b.classList.remove("is-active")); update(); }));
    presets.forEach((b) => b.addEventListener("click", () => {
      presets.forEach((x) => x.classList.toggle("is-active", x === b));
      invR.value = b.dataset.inv; cfR.value = b.dataset.cf; rateR.value = b.dataset.rate;
      update();
    }));
    update();
  }

  /* ---------------- 9. 04 ESG plan list + sheet ---------------- */
  const pillarName = { E: "環境", S: "社會", G: "治理" };
  const horizonsHtml = (p) => `
    <div class="sheet__laws"><strong>法規與外部要求：</strong>${esc(p.laws)}</div>
    <div class="hz">${p.horizons.map((h) => `
      <div class="hz__item"><p class="hz__tag">${esc(h.tag)}</p><p class="hz__text">${esc(h.text)}</p><p class="hz__kpi">KPI｜${esc(h.kpi)}</p></div>`).join("")}
    </div>`;
  const plansEl = $("#plans");
  if (plansEl && D.esgPlans) {
    const render = (key) => {
      plansEl.innerHTML = D.esgPlans[key].map((p, i) => `
        <button type="button" class="plan" data-pk="${key}" data-pi="${i}">
          <span class="plan__code">${p.code}</span>
          <span class="plan__title">${esc(p.title)}</span>
          <span class="plan__kpi">${esc(p.horizons[1].kpi)}</span>
          <span class="plus" aria-hidden="true"></span>
        </button>`).join("");
    };
    plansEl.addEventListener("click", (e) => {
      const b = e.target.closest(".plan");
      if (!b) return;
      const p = D.esgPlans[b.dataset.pk][+b.dataset.pi];
      openSheet({ eyebrow: `${p.code} · ${pillarName[b.dataset.pk]}面 · 規劃目標`, title: p.title, html: horizonsHtml(p) }, b);
    });
    $$("[data-pillar]").forEach((t) => t.addEventListener("click", () => {
      $$("[data-pillar]").forEach((x) => { const on = x === t; x.classList.toggle("is-active", on); x.setAttribute("aria-selected", String(on)); });
      render(t.dataset.pillar);
    }));
    render("E");
  }

  /* ---------------- 10. 05 Grievance (6 languages) ---------------- */
  const langs = $("#langs");
  const gForm = $("#gForm");
  if (langs && D.grievanceI18n) {
    let active = "zh-TW";
    langs.innerHTML = Object.entries(D.grievanceI18n).map(([k, v]) =>
      `<button type="button" class="lang" role="tab" data-lang="${k}" lang="${k}">${esc(v.langLabel)}</button>`).join("");
    const setText = (id, t) => { const el = $("#" + id); if (el) el.textContent = t; };
    const apply = (k) => {
      const t = D.grievanceI18n[k];
      if (!t) return;
      active = k;
      $$(".lang", langs).forEach((b) => { const on = b.dataset.lang === k; b.classList.toggle("is-active", on); b.setAttribute("aria-selected", String(on)); });
      const form = $(".gform");
      if (form) form.setAttribute("lang", k);
      setText("gBadge", t.badge); setText("gTitle", t.title); setText("gSubtitle", t.subtitle);
      setText("gCatLabel", t.catLabel); setText("gPlantLabel", t.plantLabel);
      setText("gDetailLabel", t.detailLabel); setText("gContactLabel", t.contactLabel); setText("gSubmit", t.submitBtn);
      $("#gCategory").innerHTML = t.categories.map((c) => `<option>${esc(c)}</option>`).join("");
      $("#gPlant").innerHTML = t.plants.map((c) => `<option>${esc(c)}</option>`).join("");
      $("#gDetail").placeholder = t.placeholder;
      $("#gContact").placeholder = t.contactPlaceholder;
      $("#gReceipt").classList.remove("is-visible");
    };
    langs.addEventListener("click", (e) => { const b = e.target.closest("[data-lang]"); if (b) apply(b.dataset.lang); });
    if (gForm) gForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const t = D.grievanceI18n[active];
      const id = `HX-2026-${Math.floor(1000 + Math.random() * 9000)}`;
      const rc = $("#gReceipt");
      rc.innerHTML = `<strong>${esc(t.receiptTitle)}</strong><code>${id}</code><p style="margin-top:6px;font-size:.8rem">${esc(t.receiptNote)}</p>`;
      rc.classList.add("is-visible");
      $("#gDetail").value = ""; $("#gContact").value = "";
    });
    apply("zh-TW");
  }

  /* ---------------- 11. 06 Timeline progress line ---------------- */
  const tl = $("#tl"), tlFill = $("#tlFill");
  if (tl && tlFill) {
    scrollFns.push(() => {
      const r = tl.getBoundingClientRect();
      const p = clamp((window.innerHeight * 0.6 - r.top) / r.height, 0, 1);
      tlFill.style.height = `calc(${(p * 100).toFixed(2)}% - 16px)`;
    });
  }

  /* ======================= DATA ROOM ======================= */

  /* A. org groups */
  const orgEl = $("#orgGroups");
  if (orgEl && D.orgGroups) {
    orgEl.innerHTML = D.orgGroups.map((g) => `
      <details${g.id === "climate" ? " open" : ""}>
        <summary><b>${esc(g.name)}</b><small>組長：${esc(g.lead)}</small><span class="plus" aria-hidden="true"></span></summary>
        <div class="grp-body"><span class="tag tag--forest">${esc(g.scope)}</span><p>${esc(g.detail)}</p></div>
      </details>`).join("");
  }

  /* C. materiality matrix */
  const mInfo = $("#matrixInfo");
  if (mInfo && D.materialityCells) {
    const cells = $$("[data-mx]");
    const pick = (k) => {
      const c = D.materialityCells[k];
      if (!c) return;
      cells.forEach((x) => { const on = x.dataset.mx === k; x.classList.toggle("is-active", on); x.setAttribute("aria-pressed", String(on)); });
      mInfo.innerHTML = `<b>${esc(c.label)}</b>　<span class="mono" style="font-size:.76rem">${esc(c.rule)}</span><p style="margin-top:6px">${esc(c.desc)}</p>`;
    };
    cells.forEach((x) => x.addEventListener("click", () => pick(x.dataset.mx)));
    pick("hi-hi");
  }

  /* D. full plans + KPI tables */
  const planFull = $("#planFull");
  if (planFull && D.esgPlans) {
    planFull.innerHTML = ["E", "S", "G"].map((k) => `
      <p class="label" style="padding:22px 0 6px">${k} · ${pillarName[k]}面</p>
      ${D.esgPlans[k].map((p) => `
        <details>
          <summary><span>${p.code}</span><b>${esc(p.title)}</b><span class="plus" aria-hidden="true"></span></summary>
          <div class="pf-body">${horizonsHtml(p)}</div>
        </details>`).join("")}`).join("");
  }
  const kpiCore = $("#kpiCore");
  if (kpiCore && D.kpiCore) {
    kpiCore.innerHTML = D.kpiCore.map((r) => `
      <tr><td><strong>${esc(r.name)}</strong></td>
      <td data-label="2025 現況" class="num">${esc(r.y25)}</td>
      <td data-label="2028 目標" class="num">${esc(r.y28)}</td>
      <td data-label="2030 目標" class="num hi">${esc(r.y30)}</td>
      <td data-label="同業校準" class="muted">${esc(r.peer)}</td></tr>`).join("");
  }
  const kpiSG = $("#kpiSG");
  if (kpiSG && D.kpiSG) {
    kpiSG.innerHTML = D.kpiSG.map((r) => `
      <tr><td><strong>${esc(r.name)}</strong></td>
      <td data-label="面向"><span class="tag ${r.pillar === "S" ? "tag--kraft" : "tag--forest"}">${r.pillar}</span></td>
      <td data-label="短期">${esc(r.short)}</td>
      <td data-label="中期" class="hi">${esc(r.mid)}</td>
      <td data-label="權責">${esc(r.owner)}</td></tr>`).join("");
  }

  /* E. gantt */
  const gGrid = $("#ganttGrid"), gInfo = $("#ganttInfo");
  if (gGrid && D.ganttRows) {
    const M = D.ganttMonths;
    let filter = "all";
    let sel = 6; // 6/15 ISO 14064-3 定版
    const render = () => {
      const months = M.map((m, i) => {
        const [yy, mm] = m.split("/");
        return `<span class="${i === 2 ? "is-cny" : ""}"><b class="g-yr">${yy}/</b>${mm}</span>`;
      }).join("");
      gGrid.innerHTML = `<div class="g-head" aria-hidden="true"><span class="g-name">工作項目 ＼ 月份</span><div class="g-months">${months}</div></div>` +
        D.ganttRows.map((r, i) => ({ r, i })).filter(({ r }) => filter === "all" || r.type === filter).map(({ r, i }) => `
          <button type="button" class="g-row${r.type === "legal" ? " is-legal" : ""}${i === sel ? " is-selected" : ""}" data-g="${i}" aria-pressed="${i === sel}">
            <span class="g-name"><i aria-hidden="true"></i>${esc(r.name)}</span>
            <span class="g-track" aria-label="${r.span.map((x) => M[x]).join("、")}">${M.map((_, m) => `<span class="${r.span.includes(m) ? "on" : m === 2 ? "is-cny" : ""}"></span>`).join("")}</span>
          </button>`).join("");
    };
    const info = () => {
      const r = D.ganttRows[sel];
      gInfo.innerHTML = `<span class="tag ${r.type === "work" ? "tag--forest" : "tag--kraft"}">${r.type === "work" ? "本計畫工作項目" : "法定期限節點"}</span>
        <span class="mono" style="font-size:.74rem;color:var(--ink-3);margin-left:6px">${r.span.map((i) => M[i]).join(" → ")}</span>
        <strong>${esc(r.name)}</strong>${esc(r.note)}`;
    };
    gGrid.addEventListener("click", (e) => {
      const b = e.target.closest("[data-g]");
      if (!b) return;
      sel = +b.dataset.g;
      render(); info();
    });
    $$("[data-gf]").forEach((b) => b.addEventListener("click", () => {
      filter = b.dataset.gf;
      $$("[data-gf]").forEach((x) => x.classList.toggle("is-active", x === b));
      render();
    }));
    render(); info();
  }

  /* data-room nav active chip */
  const drNav = $("#drNav");
  const drSecs = $$("[data-dr]");
  if (drNav && drSecs.length && "IntersectionObserver" in window) {
    const links = $$("a", drNav);
    const seen = new Set();
    let current = null;
    const dio = new IntersectionObserver((entries) => {
      entries.forEach((en) => (en.isIntersecting ? seen.add(en.target) : seen.delete(en.target)));
      const cur = drSecs.find((s) => seen.has(s)) || null;
      if (cur === current) return;
      current = cur;
      if (!cur) drNav.scrollTo({ left: 0 });
      links.forEach((a) => {
        const on = !!cur && a.getAttribute("href") === "#" + cur.id;
        a.classList.toggle("is-active", on);
        if (on) drNav.scrollTo({ left: a.offsetLeft - drNav.clientWidth / 2 + a.offsetWidth / 2, behavior: reduceMotion ? "auto" : "smooth" });
      });
    }, { rootMargin: "-35% 0px -60% 0px" });
    drSecs.forEach((s) => dio.observe(s));
  }

  onScroll();
})();
