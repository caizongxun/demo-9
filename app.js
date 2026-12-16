/* ==========================================================================
   Aether One — Shared Multi-Page Acoustic Studio Engine
   Zero dependencies | Cross-page theme persistence & View Transition fallback
   ========================================================================== */
(function () {
  "use strict";

  const THEME_KEY = "aether_theme";
  const THEMES = ["alabaster", "walnut", "obsidian"];
  const THEME_NAMES = { alabaster: "Alabaster", walnut: "Walnut", obsidian: "Obsidian" };
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* 1. Persistent Cross-Page Theme Switching */
  function applyTheme(theme) {
    const safe = THEMES.includes(theme) ? theme : "alabaster";
    document.documentElement.setAttribute("data-theme", safe);
    try {
      window.localStorage.setItem(THEME_KEY, safe);
    } catch (_e) {
      /* ignore in restricted previews */
    }
    document.querySelectorAll("[data-set-theme]").forEach((btn) => {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-set-theme") === safe ? "true" : "false");
    });
    const mLbl = document.getElementById("mobileThemeText");
    if (mLbl) mLbl.textContent = THEME_NAMES[safe];
  }

  let initial = document.documentElement.getAttribute("data-theme") || "alabaster";
  try {
    const stored = window.localStorage.getItem(THEME_KEY);
    if (stored && THEMES.includes(stored)) initial = stored;
  } catch (_e) {
    /* ignore */
  }
  applyTheme(initial);

  document.querySelectorAll("[data-set-theme]").forEach((btn) => {
    btn.addEventListener("click", () => applyTheme(btn.getAttribute("data-set-theme")));
  });

  const mCycle = document.getElementById("mobileThemeBtn");
  if (mCycle) {
    mCycle.addEventListener("click", () => {
      const cur = document.documentElement.getAttribute("data-theme") || "alabaster";
      const next = THEMES[(THEMES.indexOf(cur) + 1) % THEMES.length];
      applyTheme(next);
    });
  }

  /* 2. Hero Entrance Trigger */
  window.requestAnimationFrame(() => {
    document.body.classList.add("is-ready");
  });

  /* 3. Centered Mobile Acoustic Sheet Modal */
  const menuOpen = document.getElementById("menuOpenBtn");
  const menuClose = document.getElementById("menuCloseBtn");
  const sheet = document.getElementById("mobileSheet");
  const backdrop = document.getElementById("sheetBackdrop");

  function setSheet(open) {
    if (!sheet || !backdrop || !menuOpen) return;
    sheet.classList.toggle("is-open", open);
    backdrop.classList.toggle("is-open", open);
    sheet.setAttribute("aria-hidden", open ? "false" : "true");
    menuOpen.setAttribute("aria-expanded", open ? "true" : "false");
  }

  if (menuOpen) menuOpen.addEventListener("click", () => setSheet(!sheet.classList.contains("is-open")));
  if (menuClose) menuClose.addEventListener("click", () => setSheet(false));
  if (backdrop) backdrop.addEventListener("click", () => setSheet(false));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setSheet(false);
  });

  /* 4. Cross-Page Acoustic Veil Fallback */
  const veil = document.getElementById("acousticVeil");
  const veilLabel = document.getElementById("veilLabel");
  document.querySelectorAll("a[data-page-link]").forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      if (!href || href.startsWith("#") || e.metaKey || e.ctrlKey || e.shiftKey) return;
      setSheet(false);
      if (prefersReduced || !veil) return;
      e.preventDefault();
      if (veilLabel) veilLabel.textContent = link.getAttribute("data-page-label") || "Aether One";
      veil.classList.add("is-active");
      window.setTimeout(() => {
        window.location.href = href;
      }, 220);
    });
  });

  /* 5. Scroll-Driven Harmonic Wave-Breath Manifesto (index.html) & Macro Parallax (acoustics.html) */
  const harmonicZone = document.getElementById("acousticManifesto");
  const harmonicLines = Array.from(document.querySelectorAll(".harmonic-line"));
  const soundstagePct = document.getElementById("soundstagePct");
  const meterBars = Array.from(document.querySelectorAll(".meter-bar"));
  const macroPlate = document.getElementById("macroPlate");

  let scrollTicking = false;
  function runScroll() {
    scrollTicking = false;
    const vh = window.innerHeight || 800;

    if (harmonicZone && harmonicLines.length) {
      const r = harmonicZone.getBoundingClientRect();
      const start = vh * 0.84;
      const span = Math.max(260, r.height + vh * 0.25);
      const prog = Math.min(1, Math.max(0, (start - r.top) / span));

      if (soundstagePct) soundstagePct.textContent = `${Math.round(prog * 100)}%`;

      if (!prefersReduced) {
        const n = harmonicLines.length;
        harmonicLines.forEach((line, idx) => {
          const s = idx / n;
          const e = (idx + 0.82) / n;
          const t = Math.min(1, Math.max(0, (prog - s) / Math.max(0.1, e - s)));
          line.style.setProperty("--line-op", (0.25 + t * 0.75).toFixed(3));
          line.style.setProperty("--line-y", `${((1 - t) * 12).toFixed(1)}px`);
          line.style.setProperty("--line-sc", (0.985 + t * 0.015).toFixed(4));
        });

        meterBars.forEach((bar, i) => {
          const wave = Math.abs(Math.sin(prog * Math.PI * 1.6 + i * 0.65));
          const pct = Math.round(18 + wave * 76 * Math.max(0.25, prog));
          bar.style.setProperty("--bar-h", `${pct}%`);
        });
      }
    }

    if (macroPlate && !prefersReduced) {
      const r = macroPlate.getBoundingClientRect();
      const vis = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
      macroPlate.style.setProperty("--macro-scale", (1.045 - vis * 0.045).toFixed(4));
      macroPlate.style.setProperty("--macro-y", `${((0.5 - vis) * 14).toFixed(1)}px`);
    }
  }

  function onScroll() {
    if (!scrollTicking) {
      scrollTicking = true;
      window.requestAnimationFrame(runScroll);
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  runScroll();

  /* 6. Page 02: DOM-Measured Sliding Underline Tab Filter */
  const tabBtns = Array.from(document.querySelectorAll("[data-ac-tab]"));
  const tabRail = document.getElementById("tabRailIndicator");
  const modGrid = document.getElementById("moduleGrid");

  const MODULES = [
    { cat: "drivers", tag: "Drivers", title: "50 mm Silk-Composite Dome", desc: "Hand-matched within 0.4 dB left-to-right for effortless midrange warmth and zero metallic glare.", spec: "10 Hz – 42 kHz · 32 Ω" },
    { cat: "drivers", tag: "Tuning", title: "Dual-Chamber Acoustic Vent", desc: "Micro-milled rear linen mesh relieves ear-cup air pressure during four-hour listening sessions.", spec: "0.08% THD @ 1 kHz" },
    { cat: "silence", tag: "Silence", title: "Eight-Mic Adaptive Quiet", desc: "Samples room noise 48,000 times per second without introducing cabin-pressure hiss.", spec: "Up to -44 dB isolation" },
    { cat: "silence", tag: "Silence", title: "Natural Voice Pass-Through", desc: "Single tap softens music and opens calibrated external microphones for clear conversation.", spec: "Zero-latency transparency" },
    { cat: "materials", tag: "Materials", title: "Satin Anodized 6061 Aluminum", desc: "Bead-blasted yokes and chamfered ear-cup rings age gracefully without glossy fingerprint glare.", spec: "278 g total weight" },
    { cat: "materials", tag: "Materials", title: "Magnetic Lambskin Cushions", desc: "Snap-off slow-rebound memory cushions allow effortless replacement or linen swaps in seconds.", spec: "Tool-free magnetic lock" }
  ];

  function moveRail(btn) {
    if (!tabRail || !btn) return;
    tabRail.style.width = `${btn.offsetWidth}px`;
    tabRail.style.transform = `translateX(${btn.offsetLeft}px)`;
  }

  function renderModules(filter, animate) {
    if (!modGrid) return;
    const list = filter === "all" ? MODULES : MODULES.filter((m) => m.cat === filter);
    const paint = () => {
      modGrid.innerHTML = list
        .map(
          (m) => `
        <article class="module-card">
          <span class="module-tag">${m.tag}</span>
          <h3 class="module-title">${m.title}</h3>
          <p class="section-copy">${m.desc}</p>
          <div class="module-spec">${m.spec}</div>
        </article>`
        )
        .join("");
      modGrid.classList.remove("is-fading");
    };
    if (animate && !prefersReduced) {
      modGrid.classList.add("is-fading");
      window.setTimeout(paint, 140);
    } else {
      paint();
    }
  }

  if (tabBtns.length && modGrid) {
    tabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        tabBtns.forEach((b) => b.setAttribute("aria-selected", b === btn ? "true" : "false"));
        moveRail(btn);
        renderModules(btn.getAttribute("data-ac-tab"), true);
      });
    });
    renderModules("all", false);
    window.requestAnimationFrame(() => moveRail(tabBtns[0]));
    window.addEventListener("resize", () => {
      const active = tabBtns.find((b) => b.getAttribute("aria-selected") === "true") || tabBtns[0];
      moveRail(active);
    });
  }

  /* 7. Page 02: Interactive Acoustic Sound-Signature & ANC Simulator */
  const simBtns = Array.from(document.querySelectorAll("[data-sound-profile]"));
  const ancSlider = document.getElementById("ancSlider");
  const ancReadout = document.getElementById("ancReadout");
  const eqBars = Array.from(document.querySelectorAll(".eq-bar-fill"));
  const outIsolation = document.getElementById("outIsolation");
  const outBattery = document.getElementById("outBattery");
  const outSignature = document.getElementById("outSignature");

  const PROFILES = {
    reference: { label: "Studio Neutral", bars: [52, 54, 56, 55, 56, 58, 54, 50] },
    vinyl:     { label: "Warm Analog",    bars: [68, 72, 66, 58, 54, 48, 44, 40] },
    vocal:     { label: "Intimate Vocal", bars: [46, 52, 64, 76, 78, 66, 54, 46] },
    acoustic:  { label: "Airy Hall",      bars: [54, 58, 56, 60, 66, 74, 78, 70] }
  };

  let curProfile = "reference";
  function updateSoundSim() {
    if (!ancSlider) return;
    const anc = Number(ancSlider.value);
    const prof = PROFILES[curProfile] || PROFILES.reference;
    if (ancReadout) ancReadout.textContent = `${anc}% Isolation`;
    const db = Math.round(4 + (anc / 100) * 40);
    const hrs = Math.round(56 - (anc / 100) * 14);
    if (outIsolation) outIsolation.textContent = `-${db} dB`;
    if (outBattery) outBattery.textContent = `${hrs} hrs`;
    if (outSignature) outSignature.textContent = prof.label;

    eqBars.forEach((bar, i) => {
      const base = prof.bars[i] || 50;
      const ancBoost = i < 2 ? Math.round((anc / 100) * 6) : 0;
      bar.style.height = `${Math.min(96, base + ancBoost)}%`;
    });
  }

  if (simBtns.length && ancSlider) {
    simBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        curProfile = btn.getAttribute("data-sound-profile") || "reference";
        simBtns.forEach((b) => b.setAttribute("aria-pressed", b === btn ? "true" : "false"));
        updateSoundSim();
      });
    });
    ancSlider.addEventListener("input", updateSoundSim);
    updateSoundSim();
  }

  /* 8. Page 03: Bespoke Headphone Configurator & Reservation Form */
  const finishBtns = Array.from(document.querySelectorAll("[data-cfg-finish]"));
  const padBtns = Array.from(document.querySelectorAll("[data-cfg-pad]"));
  const cableBtns = Array.from(document.querySelectorAll("[data-cfg-cable]"));
  const chkEngrave = document.getElementById("cfgEngrave");
  const chkCare = document.getElementById("cfgCare");
  const outUpgrades = document.getElementById("cfgUpgrades");
  const outTotal = document.getElementById("cfgTotal");
  const outDispatch = document.getElementById("cfgDispatch");
  const lockCfgBtn = document.getElementById("lockCfgBtn");
  const resSummary = document.getElementById("resSummary");
  const resForm = document.getElementById("reserveForm");
  const resMsg = document.getElementById("reserveMsg");

  const FINISH_MAP = {
    champagne: { label: "Warm Champagne", add: 0 },
    walnut:    { label: "Brushed Walnut", add: 40 },
    obsidian:  { label: "Matte Obsidian", add: 40 }
  };
  const PAD_MAP = {
    lambskin: { label: "Taupe Lambskin", add: 0 },
    linen:    { label: "Acoustic Linen", add: 35 },
    dual:     { label: "Dual Cushion Pack", add: 95 }
  };
  const CABLE_MAP = {
    standard: { label: "USB-C + 3.5mm", add: 0 },
    balanced: { label: "4.4mm Balanced", add: 65 },
    dac:      { label: "Pocket Reference DAC", add: 190 }
  };

  let cfg = { finish: "champagne", pad: "lambskin", cable: "standard" };

  function updateConfig() {
    if (!outTotal) return null;
    const base = 649;
    let extra = FINISH_MAP[cfg.finish].add + PAD_MAP[cfg.pad].add + CABLE_MAP[cfg.cable].add;
    const extrasList = [];
    if (chkEngrave && chkEngrave.checked) { extra += 45; extrasList.push("Monogram Engraving"); }
    if (chkCare && chkCare.checked) { extra += 85; extrasList.push("3-Yr Acoustic Care"); }
    const total = base + extra;
    if (outUpgrades) outUpgrades.textContent = `+$${extra}`;
    outTotal.textContent = `$${total.toLocaleString("en-US")}`;
    if (outDispatch) outDispatch.textContent = chkEngrave && chkEngrave.checked ? "Batch 04 · Ships in 7 days (engraved)" : "Batch 04 · Ships in 3 business days";
    return {
      total,
      text: `Aether One (${FINISH_MAP[cfg.finish].label} · ${PAD_MAP[cfg.pad].label} · ${CABLE_MAP[cfg.cable].label}${extrasList.length ? " · " + extrasList.join(", ") : ""}) — $${total.toLocaleString("en-US")}`
    };
  }

  function bindGroup(btns, key) {
    btns.forEach((btn) => {
      btn.addEventListener("click", () => {
        cfg[key] = btn.getAttribute(`data-cfg-${key}`);
        btns.forEach((b) => b.setAttribute("aria-pressed", b === btn ? "true" : "false"));
        updateConfig();
      });
    });
  }

  if (outTotal) {
    bindGroup(finishBtns, "finish");
    bindGroup(padBtns, "pad");
    bindGroup(cableBtns, "cable");
    [chkEngrave, chkCare].forEach((el) => {
      if (el) el.addEventListener("change", updateConfig);
    });
    updateConfig();
  }

  if (lockCfgBtn && resSummary) {
    lockCfgBtn.addEventListener("click", () => {
      const snap = updateConfig();
      if (snap) resSummary.value = snap.text;
      resSummary.focus();
    });
  }

  if (resForm && resMsg) {
    resForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = (document.getElementById("resName")?.value || "").trim();
      const email = (document.getElementById("resEmail")?.value || "").trim();
      if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        resMsg.className = "form-msg is-visible is-error";
        resMsg.textContent = "Please provide your name and a valid email address to reserve your Batch 04 build slot.";
        return;
      }
      const snap = updateConfig();
      resMsg.className = "form-msg is-visible is-ok";
      resMsg.textContent = `Reserved for ${name}. Your Batch 04 allocation (${snap ? snap.text : "Aether One"}) confirmation has been queued for ${email}.`;
    });
  }
})();
