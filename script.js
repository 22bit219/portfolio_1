/* ============================================================================
   GOKULNATH A — INTERACTIVE 3D PORTFOLIO ENGINE (v2)
   ----------------------------------------------------------------------------
   Distinct Scene-Per-Chapter 3D Choreography:
   01 INTRO   -> Centered Hero + Floating Crystal Halo + Pressable AI Keycap
   02 ABOUT   -> Avatar Spotlight (Right) inside Orbital Rings + Profile Slide
   03 CRAFT   -> Wide 3D Workstation + 7 Expanding Orbiting Skill Badges
   04 AI      -> Huge Rotating Holographic 3D Neural Network Sphere (Centered)
   05 WORK    -> Tilted 3D Floating Netflix Data Analysis Screen Stack
   06 PATH    -> Dynamic Side-Tracking Camera Gliding Along Glowing Timeline Rail
   07 CONTACT -> Warm Greeting Avatar Return + Waving Badge + Keycap
   ============================================================================ */

(() => {
  "use strict";

  /* --------------------------------------------------------------------------
     0. CONSTANTS & CONFIG
     -------------------------------------------------------------------------- */
  const CHAPTER_IDS = ["intro", "about", "craft", "ai", "work", "path", "contact"];
  const TOTAL_CHAPTERS = CHAPTER_IDS.length;

  const SKILL_DATA = [
    { name: "Python", short: "Py", sub: "Core Language", color: "#7B2CBF", accent: "#C4B5FD", desc: "Scripting, automation, clean data pipelines, and AI foundations." },
    { name: "Pandas", short: "pd", sub: "DataFrames", color: "#6D28D9", accent: "#A3E635", desc: "Wrangling, deduplication, merges, groupby aggregations on ~9K rows." },
    { name: "NumPy", short: "np", sub: "Numerics", color: "#65A30D", accent: "#BEF264", desc: "Fast vectorized arrays, transformations, and statistical operations." },
    { name: "Power BI", short: "BI", sub: "Dashboards", color: "#D97706", accent: "#FDE68A", desc: "Interactive executive reports with Year, Country & Type slicers." },
    { name: "Data Prep", short: "ETL", sub: "Preprocessing", color: "#84CC16", accent: "#ECFCCB", desc: "Duplicate removal, null imputation, and schema standardization." },
    { name: "EDA", short: "EDA", sub: "Analysis", color: "#9333EA", accent: "#E9D5FF", desc: "Uncovering trends, outliers, genres, and regional contributions." },
    { name: "Data Viz", short: "VIZ", sub: "Visuals", color: "#16A34A", accent: "#BBF7D0", desc: "Bar charts, line graphs, heatmaps, and distribution histograms." }
  ];

  // Each chapter now owns a distinct scene visibility mix so the avatar NEVER stays stuck!
  const CAMERA_KEYFRAMES = [
    // 0: INTRO — Clean editorial centered hero with subtle minimal orb & rings (NO cluttered box/knot!)
    {
      camPos: [0.0, 1.32, 7.1],
      lookAt: [0.0, 1.05, 0.0],
      charPos: [2.25, 1.2, -1.6],
      charScale: 0.72,
      charRotY: -0.22,
      charOpacity: 0.0,
      heroVis: 1.0,
      keycapVis: 0.0,
      workstationVis: 0.0,
      neuralVis: 0.0,
      workStackVis: 0.0,
      timelineVis: 0.0
    },
    // 1: ABOUT — Avatar prominently spotlighted on the RIGHT inside glowing orbital rings
    {
      camPos: [-0.25, 1.35, 6.2],
      lookAt: [0.15, 1.18, 0.0],
      charPos: [1.95, 1.22, 0.0],
      charScale: 1.14,
      charRotY: -0.2,
      charOpacity: 1.0,
      heroVis: 0.0,
      keycapVis: 0.0,
      workstationVis: 0.0,
      neuralVis: 0.0,
      workStackVis: 0.0,
      timelineVis: 0.0
    },
    // 2: CRAFT — Wide studio workstation + 7 expanding orbiting skill badges (avatar gone!)
    {
      camPos: [-2.15, 2.55, 8.9],
      lookAt: [-0.85, 1.12, 0.0],
      charPos: [-2.6, 1.2, -2.5],
      charScale: 0.5,
      charRotY: 0.3,
      charOpacity: 0.0,
      heroVis: 0.0,
      keycapVis: 0.0,
      workstationVis: 1.0,
      neuralVis: 0.0,
      workStackVis: 0.0,
      timelineVis: 0.0
    },
    // 3: AI FOCUS — Dramatic centered rotating 3D Neural Network Sphere (avatar gone!)
    {
      camPos: [0.0, 1.32, 6.1],
      lookAt: [0.0, 1.25, -0.8],
      charPos: [2.8, 1.2, -3.5],
      charScale: 0.4,
      charRotY: 0.0,
      charOpacity: 0.0,
      heroVis: 0.0,
      keycapVis: 0.0,
      workstationVis: 0.0,
      neuralVis: 1.0,
      workStackVis: 0.0,
      timelineVis: 0.0
    },
    // 4: WORK — Tilted 3D floating Netflix screen stack on the right (avatar gone!)
    {
      camPos: [0.35, 1.55, 6.7],
      lookAt: [0.45, 1.18, -0.2],
      charPos: [4.2, 1.1, -3.6],
      charScale: 0.4,
      charRotY: -0.4,
      charOpacity: 0.0,
      heroVis: 0.0,
      keycapVis: 0.0,
      workstationVis: 0.0,
      neuralVis: 0.0,
      workStackVis: 1.0,
      timelineVis: 0.0
    },
    // 5: PATH — Dynamic side-tracking camera along glowing 3D timeline rail (avatar gone!)
    {
      camPos: [0.0, 2.25, 7.6],
      lookAt: [0.0, 0.72, -0.8],
      charPos: [-4.0, 1.2, -4.0],
      charScale: 0.4,
      charRotY: 0.2,
      charOpacity: 0.0,
      heroVis: 0.0,
      keycapVis: 0.0,
      workstationVis: 0.0,
      neuralVis: 0.0,
      workStackVis: 0.0,
      timelineVis: 1.0
    },
    // 6: CONTACT — Warm hero return with waving greeting avatar + floating AI keycap
    {
      camPos: [-0.25, 1.32, 6.0],
      lookAt: [0.22, 1.18, 0.0],
      charPos: [1.72, 1.24, 0.1],
      charScale: 1.14,
      charRotY: -0.14,
      charOpacity: 1.0,
      heroVis: 0.18,
      keycapVis: 0.65,
      workstationVis: 0.0,
      neuralVis: 0.15,
      workStackVis: 0.0,
      timelineVis: 0.0
    }
  ];

  // Dynamic lighting presets (DUSK default — purple/dusk + neon lime!)
  const LIGHTING_PRESETS = {
    day: {
      fogColor: 0xe6ebf6,
      fogDensity: 0.026,
      hemiSky: 0xffffff,
      hemiGround: 0xc9d2eb,
      hemiInt: 1.18,
      keyColor: 0xfffdf8,
      keyInt: 1.5,
      rimPurpleColor: 0x7b2cbf,
      rimPurpleInt: 1.3,
      rimLimeColor: 0x84cc16,
      rimLimeInt: 1.15,
      floorColor: 0xe4e9f4,
      floorOpacity: 0.42,
      particleColor: 0x7b2cbf,
      particleOpacity: 0.42
    },
    dusk: {
      fogColor: 0x26153c,
      fogDensity: 0.032,
      hemiSky: 0xe9d5ff,
      hemiGround: 0x1d1130,
      hemiInt: 0.96,
      keyColor: 0xffd2a6,
      keyInt: 1.55,
      rimPurpleColor: 0xa855f7,
      rimPurpleInt: 2.6,
      rimLimeColor: 0xa3e635,
      rimLimeInt: 1.95,
      floorColor: 0x1f1234,
      floorOpacity: 0.56,
      particleColor: 0xa3e635,
      particleOpacity: 0.58
    },
    night: {
      fogColor: 0x070a18,
      fogDensity: 0.038,
      hemiSky: 0x3b3578,
      hemiGround: 0x070a16,
      hemiInt: 0.58,
      keyColor: 0xdbeafe,
      keyInt: 1.0,
      rimPurpleColor: 0x8b5cf6,
      rimPurpleInt: 3.2,
      rimLimeColor: 0xa3e635,
      rimLimeInt: 2.5,
      floorColor: 0x0b0f22,
      floorOpacity: 0.65,
      particleColor: 0xa3e635,
      particleOpacity: 0.68
    }
  };

  /* --------------------------------------------------------------------------
     1. STATE
     -------------------------------------------------------------------------- */
  const state = {
    theme: "dusk",
    scrollTarget: 0,
    scrollCurrent: 0,
    activeChapter: 0,
    mouseX: 0,
    mouseY: 0,
    mouseSmoothX: 0,
    mouseSmoothY: 0,
    dragYaw: 0,
    dragPitch: 0,
    dragTargetYaw: 0,
    dragTargetPitch: 0,
    isDragging: false,
    lastDragX: 0,
    lastDragY: 0,
    focusedSkill: -1,
    activeWorkScreen: 0,
    keycapPress: 0,
    keycapVel: 0,
    keycapPulse: 0,
    menuOpen: false,
    cvOpen: false,
    hybridAvatar: false,
    reducedMotion: window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  };

  /* --------------------------------------------------------------------------
     2. DOM REFERENCES
     -------------------------------------------------------------------------- */
  const dom = {
    html: document.documentElement,
    body: document.body,
    preloader: document.getElementById("preloader"),
    preloaderFill: document.getElementById("preloaderFill"),
    canvas: document.getElementById("sceneCanvas"),
    trailCanvas: document.getElementById("cursorTrailCanvas"),
    avatarStage: document.getElementById("avatarStage"),
    avatarRig: document.getElementById("avatarRig"),
    avatarWaveBadge: document.getElementById("avatarWaveBadge"),
    cursorDot: document.getElementById("cursorDot"),
    cursorRing: document.getElementById("cursorRing"),
    cursorLabel: document.getElementById("cursorLabel"),
    menuToggle: document.getElementById("menuToggle"),
    fullscreenMenu: document.getElementById("fullscreenMenu"),
    cvModal: document.getElementById("cvModal"),
    printCvBtn: document.getElementById("printCvBtn"),
    scrubberProgress: document.getElementById("scrubberProgress"),
    themeIndicator: document.getElementById("themeIndicator"),
    markers: Array.from(document.querySelectorAll(".marker")),
    chapters: Array.from(document.querySelectorAll(".chapter")),
    milestoneCards: Array.from(document.querySelectorAll(".milestone-card")),
    themeButtons: Array.from(document.querySelectorAll("[data-theme-btn]")),
    navLinks: Array.from(document.querySelectorAll("[data-nav]")),
    openCvBtns: Array.from(document.querySelectorAll("[data-open-cv]")),
    closeCvBtns: Array.from(document.querySelectorAll("[data-close-cv]")),
    magneticEls: Array.from(document.querySelectorAll(".magnetic-el")),
    skillPills: Array.from(document.querySelectorAll(".skill-pill")),
    skillCaption: document.getElementById("skillCaption"),
    workTabs: Array.from(document.querySelectorAll(".work-tab")),
    copyButtons: Array.from(document.querySelectorAll("[data-copy]")),
    copyToast: document.getElementById("copyToast"),
    copyToastText: document.getElementById("copyToastText")
  };

  /* --------------------------------------------------------------------------
     3. UTILITIES
     -------------------------------------------------------------------------- */
  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const smoothstep = (t) => t * t * (3 - 2 * t);

  let toastTimer = null;
  function showToast(message) {
    if (!dom.copyToast) return;
    dom.copyToastText.textContent = message;
    dom.copyToast.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => dom.copyToast.classList.remove("is-show"), 2500);
  }

  function roundedRectPath(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  /* --------------------------------------------------------------------------
     4. UI CONTROLS (Theme, Menu, CV Modal, Scroll Nav, Copy, Skills, Work)
     -------------------------------------------------------------------------- */
  function setTheme(theme) {
    if (!LIGHTING_PRESETS[theme]) return;
    state.theme = theme;
    dom.html.setAttribute("data-theme", theme);

    const idx = theme === "day" ? 0 : theme === "dusk" ? 1 : 2;
    if (dom.themeIndicator) {
      dom.themeIndicator.style.transform = `translateX(${idx * 100}%)`;
    }

    dom.themeButtons.forEach((btn) => {
      const active = btn.dataset.themeBtn === theme;
      btn.classList.toggle("is-active", active);
      if (btn.hasAttribute("aria-pressed")) {
        btn.setAttribute("aria-pressed", active ? "true" : "false");
      }
    });

    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", theme === "day" ? "#f2f4fa" : theme === "dusk" ? "#1a102b" : "#060812");
    }

    try {
      localStorage.setItem("ga-portfolio-theme-v2", theme);
    } catch (_) { /* ignore */ }
  }

  function toggleMenu(force) {
    state.menuOpen = typeof force === "boolean" ? force : !state.menuOpen;
    dom.fullscreenMenu.classList.toggle("is-open", state.menuOpen);
    dom.fullscreenMenu.setAttribute("aria-hidden", String(!state.menuOpen));
    dom.menuToggle.setAttribute("aria-expanded", String(state.menuOpen));
    dom.body.classList.toggle("menu-open", state.menuOpen);
  }

  function toggleCvModal(force) {
    state.cvOpen = typeof force === "boolean" ? force : !state.cvOpen;
    dom.cvModal.classList.toggle("is-open", state.cvOpen);
    dom.cvModal.setAttribute("aria-hidden", String(!state.cvOpen));
    dom.body.classList.toggle("modal-open", state.cvOpen);
    if (state.cvOpen && state.menuOpen) toggleMenu(false);
  }

  function scrollToChapter(index) {
    const i = clamp(index, 0, TOTAL_CHAPTERS - 1);
    const el = document.getElementById(CHAPTER_IDS[i]);
    if (el) {
      el.scrollIntoView({ behavior: state.reducedMotion ? "auto" : "smooth", block: "start" });
    }
    if (state.menuOpen) toggleMenu(false);
  }

  function updateScrollTarget() {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    state.scrollTarget = clamp(window.scrollY / maxScroll, 0, 1);
  }

  function updateActiveChapterUI(progress) {
    const exact = progress * (TOTAL_CHAPTERS - 1);
    const idx = clamp(Math.round(exact), 0, TOTAL_CHAPTERS - 1);

    if (dom.scrubberProgress) {
      dom.scrubberProgress.style.width = `${(progress * 100).toFixed(2)}%`;
    }

    if (idx !== state.activeChapter) {
      state.activeChapter = idx;
      dom.chapters.forEach((ch, i) => {
        ch.classList.toggle("is-active", i === idx);
        ch.classList.toggle("is-before", i < idx);
        ch.classList.toggle("is-after", i > idx);
      });
      dom.markers.forEach((m, i) => {
        m.classList.toggle("is-active", i === idx);
        m.classList.toggle("is-passed", i < idx);
      });
    }

    // Sequentially illuminate milestone cards during PATH chapter
    if (state.activeChapter === 5) {
      const localPath = clamp((exact - 4.55) / 0.9, 0, 1);
      const litIdx = localPath < 0.36 ? 0 : localPath < 0.7 ? 1 : 2;
      dom.milestoneCards.forEach((card, i) => {
        card.classList.toggle("is-lit", i === litIdx);
      });
    }

    if (dom.avatarWaveBadge) {
      dom.avatarWaveBadge.classList.toggle("is-waving", state.activeChapter === 6);
    }
  }

  function selectWorkScreen(idx) {
    state.activeWorkScreen = clamp(idx, 0, 3);
    dom.workTabs.forEach((tab, i) => {
      const active = i === state.activeWorkScreen;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });
  }

  function initUIEvents() {
    try {
      const saved = localStorage.getItem("ga-portfolio-theme-v2");
      if (saved && LIGHTING_PRESETS[saved]) setTheme(saved);
      else setTheme("dusk");
    } catch (_) {
      setTheme("dusk");
    }

    dom.themeButtons.forEach((btn) => {
      btn.addEventListener("click", () => setTheme(btn.dataset.themeBtn));
    });

    dom.menuToggle.addEventListener("click", () => toggleMenu());
    dom.openCvBtns.forEach((btn) => btn.addEventListener("click", () => toggleCvModal(true)));
    dom.closeCvBtns.forEach((btn) => btn.addEventListener("click", () => toggleCvModal(false)));
    if (dom.printCvBtn) {
      dom.printCvBtn.addEventListener("click", () => window.print());
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (state.cvOpen) toggleCvModal(false);
        else if (state.menuOpen) toggleMenu(false);
      } else if (!state.menuOpen && !state.cvOpen && document.activeElement.tagName === "BODY") {
        if (e.key === "ArrowDown" || e.key === "PageDown") {
          e.preventDefault();
          scrollToChapter(state.activeChapter + 1);
        } else if (e.key === "ArrowUp" || e.key === "PageUp") {
          e.preventDefault();
          scrollToChapter(state.activeChapter - 1);
        }
      }
    });

    dom.navLinks.forEach((el) => {
      el.addEventListener("click", (e) => {
        const idx = parseInt(el.dataset.nav, 10);
        if (!Number.isNaN(idx)) {
          e.preventDefault();
          scrollToChapter(idx);
        }
      });
    });

    // Magnetic button pull physics
    const fine = window.matchMedia && window.matchMedia("(pointer: fine) and (hover: hover)").matches;
    if (fine) {
      dom.magneticEls.forEach((el) => {
        el.addEventListener("pointermove", (e) => {
          const r = el.getBoundingClientRect();
          const dx = (e.clientX - (r.left + r.width * 0.5)) * 0.24;
          const dy = (e.clientY - (r.top + r.height * 0.5)) * 0.24;
          el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
        });
        el.addEventListener("pointerleave", () => {
          el.style.transform = "";
        });
      });
    }

    // Skill pill hover -> spotlight & expand 3D badge
    dom.skillPills.forEach((pill, i) => {
      const activate = () => {
        state.focusedSkill = i;
        dom.skillPills.forEach((p, idx) => p.classList.toggle("is-focused", idx === i));
        if (dom.skillCaption) {
          dom.skillCaption.textContent = `${SKILL_DATA[i].name} — ${SKILL_DATA[i].desc}`;
        }
      };
      const deactivate = () => {
        state.focusedSkill = -1;
        pill.classList.remove("is-focused");
      };
      pill.addEventListener("mouseenter", activate);
      pill.addEventListener("focus", activate);
      pill.addEventListener("mouseleave", deactivate);
      pill.addEventListener("blur", deactivate);
      pill.addEventListener("click", activate);
    });

    dom.workTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const idx = parseInt(tab.dataset.stackIdx, 10);
        if (!Number.isNaN(idx)) selectWorkScreen(idx);
      });
    });

    // Copy buttons
    dom.copyButtons.forEach((btn) => {
      btn.addEventListener("click", async () => {
        const text = btn.dataset.copy;
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(text);
          } else {
            const ta = document.createElement("textarea");
            ta.value = text;
            document.body.appendChild(ta);
            ta.select();
            document.execCommand("copy");
            ta.remove();
          }
          showToast(`Copied: ${text}`);
        } catch (_) {
          showToast(text);
        }
      });
    });

    window.addEventListener("scroll", updateScrollTarget, { passive: true });
    updateScrollTarget();
  }

  /* --------------------------------------------------------------------------
     5. UPGRADED MAGNETIC CUSTOM CURSOR + PARTICLE/GLOW TRAIL
     -------------------------------------------------------------------------- */
  const cursor = {
    tx: -120,
    ty: -120,
    rx: -120,
    ry: -120,
    lastPx: -120,
    lastPy: -120,
    label: "",
    hover3DLabel: "",
    activeEl: null,
    trailCtx: null,
    trailParticles: [],
    enabled: false,

    init() {
      const fine = window.matchMedia && window.matchMedia("(pointer: fine) and (hover: hover)").matches;
      if (!fine) return;

      this.enabled = true;
      dom.body.classList.add("custom-cursor-ready");

      if (dom.trailCanvas) {
        this.trailCtx = dom.trailCanvas.getContext("2d");
        const resizeTrail = () => {
          dom.trailCanvas.width = window.innerWidth;
          dom.trailCanvas.height = window.innerHeight;
        };
        resizeTrail();
        window.addEventListener("resize", resizeTrail);
      }

      window.addEventListener("pointermove", (e) => {
        this.tx = e.clientX;
        this.ty = e.clientY;
        state.mouseX = (e.clientX / window.innerWidth) * 2 - 1;
        state.mouseY = -(e.clientY / window.innerHeight) * 2 + 1;

        // Spawn subtle glowing lime / lavender trail orb on movement
        if (!state.reducedMotion && Math.hypot(this.tx - this.lastPx, this.ty - this.lastPy) > 8) {
          this.lastPx = this.tx;
          this.lastPy = this.ty;
          this.trailParticles.push({
            x: this.tx + (Math.random() - 0.5) * 6,
            y: this.ty + (Math.random() - 0.5) * 6,
            r: 2.5 + Math.random() * 4.5,
            life: 1.0,
            lime: Math.random() > 0.45
          });
          if (this.trailParticles.length > 28) this.trailParticles.shift();
        }

        const interactive = e.target.closest("[data-cursor], a, button");
        if (interactive) {
          this.activeEl = interactive;
          const lbl = interactive.dataset.cursor || "";
          this.setLabel(lbl);
          dom.cursorRing.classList.add("is-hover");
        } else {
          this.activeEl = null;
          if (!state.isDragging) {
            this.setLabel(this.hover3DLabel || "");
            dom.cursorRing.classList.toggle("is-hover", Boolean(this.hover3DLabel));
          }
        }
      }, { passive: true });

      document.addEventListener("pointerleave", () => {
        dom.cursorDot.style.opacity = "0";
        dom.cursorRing.style.opacity = "0";
      });

      document.addEventListener("pointerenter", () => {
        dom.cursorDot.style.opacity = "1";
        dom.cursorRing.style.opacity = "1";
      });
    },

    setLabel(text) {
      if (this.label === text) return;
      this.label = text;
      dom.cursorLabel.textContent = text;
      dom.cursorRing.classList.toggle("has-label", Boolean(text));
    },

    tick(dt) {
      if (!this.enabled) return;

      let goalX = this.tx;
      let goalY = this.ty;

      // Subtle magnetic snap when hovering interactive buttons/links
      if (this.activeEl && !state.isDragging) {
        const rect = this.activeEl.getBoundingClientRect();
        const cx = rect.left + rect.width * 0.5;
        const cy = rect.top + rect.height * 0.5;
        goalX = lerp(goalX, cx, 0.16);
        goalY = lerp(goalY, cy, 0.16);
      }

      this.rx = lerp(this.rx, goalX, 0.16);
      this.ry = lerp(this.ry, goalY, 0.16);

      dom.cursorDot.style.transform = `translate3d(${this.tx.toFixed(1)}px, ${this.ty.toFixed(1)}px, 0)`;

      // Offset slightly when pill mode is active so label sits centered around pointer
      const pillShift = this.label ? -42 : 0;
      dom.cursorRing.style.transform = `translate3d(${(this.rx + pillShift).toFixed(1)}px, ${this.ry.toFixed(1)}px, 0)`;

      // Render fading glow particle trail
      if (this.trailCtx) {
        const ctx = this.trailCtx;
        ctx.clearRect(0, 0, dom.trailCanvas.width, dom.trailCanvas.height);
        for (let i = this.trailParticles.length - 1; i >= 0; i--) {
          const p = this.trailParticles[i];
          p.life -= dt * 2.4;
          if (p.life <= 0) {
            this.trailParticles.splice(i, 1);
            continue;
          }
          const alpha = p.life * 0.34;
          const color = p.lime
            ? `rgba(163, 230, 53, ${alpha.toFixed(3)})`
            : `rgba(192, 132, 252, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * p.life, 0, Math.PI * 2);
          ctx.fillStyle = color;
          ctx.fill();
        }
      }
    }
  };

  /* --------------------------------------------------------------------------
     6. PROCEDURAL CANVAS TEXTURES
     -------------------------------------------------------------------------- */
  function createKeycapTopTexture(label = "AI") {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext("2d");

    const grad = ctx.createLinearGradient(0, 0, 512, 512);
    grad.addColorStop(0, "#291848");
    grad.addColorStop(0.55, "#161029");
    grad.addColorStop(1, "#0d0a1c");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);

    const rim = ctx.createRadialGradient(256, 220, 40, 256, 256, 240);
    rim.addColorStop(0, "rgba(157, 78, 221, 0.34)");
    rim.addColorStop(0.7, "rgba(163, 230, 53, 0.12)");
    rim.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = rim;
    roundedRectPath(ctx, 32, 32, 448, 448, 72);
    ctx.fill();

    ctx.strokeStyle = "rgba(163, 230, 53, 0.65)";
    ctx.lineWidth = 4;
    roundedRectPath(ctx, 38, 38, 436, 436, 68);
    ctx.stroke();

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.shadowColor = "rgba(163, 230, 53, 0.75)";
    ctx.shadowBlur = 24;
    ctx.fillStyle = "#E9FFD0";
    ctx.font = "700 220px 'Syne', 'Space Grotesk', sans-serif";
    ctx.fillText(label, 256, 260);

    ctx.shadowBlur = 0;
    ctx.fillStyle = "rgba(216, 180, 254, 0.92)";
    ctx.font = "600 26px 'JetBrains Mono', monospace";
    ctx.fillText("GOKULNATH · GA", 256, 398);

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    tex.anisotropy = 4;
    return tex;
  }

  function createKeycapFrontTexture() {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 192;
    const ctx = c.getContext("2d");

    ctx.fillStyle = "#18102d";
    ctx.fillRect(0, 0, 512, 192);
    ctx.fillStyle = "#A3E635";
    ctx.fillRect(156, 152, 200, 10);

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#D8B4FE";
    ctx.font = "700 84px 'Syne', sans-serif";
    ctx.fillText("GA", 256, 86);

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function createSkillBadgeTexture(skill) {
    const c = document.createElement("canvas");
    c.width = 384;
    c.height = 224;
    const ctx = c.getContext("2d");

    const grad = ctx.createLinearGradient(0, 0, 384, 224);
    grad.addColorStop(0, "#1c1233");
    grad.addColorStop(1, "#0d091b");
    roundedRectPath(ctx, 8, 8, 368, 208, 34);
    ctx.fillStyle = grad;
    ctx.fill();

    const glow = ctx.createRadialGradient(84, 88, 12, 84, 88, 150);
    glow.addColorStop(0, skill.color + "bb");
    glow.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = glow;
    roundedRectPath(ctx, 8, 8, 368, 208, 34);
    ctx.fill();

    ctx.strokeStyle = skill.accent;
    ctx.lineWidth = 4;
    roundedRectPath(ctx, 10, 10, 364, 204, 32);
    ctx.stroke();

    roundedRectPath(ctx, 32, 54, 102, 102, 24);
    ctx.fillStyle = skill.color;
    ctx.fill();

    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = skill.short.length > 2
      ? "700 30px 'JetBrains Mono', monospace"
      : "700 42px 'Syne', sans-serif";
    ctx.fillText(skill.short, 83, 107);

    ctx.textAlign = "left";
    ctx.fillStyle = "#faf6ff";
    ctx.font = "700 36px 'Syne', sans-serif";
    ctx.fillText(skill.name, 154, 96);

    ctx.fillStyle = skill.accent;
    ctx.font = "600 20px 'JetBrains Mono', monospace";
    ctx.fillText(skill.sub.toUpperCase(), 154, 136);

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    tex.anisotropy = 4;
    return tex;
  }

  function createMonitorTexture() {
    const c = document.createElement("canvas");
    c.width = 768;
    c.height = 432;
    const ctx = c.getContext("2d");

    ctx.fillStyle = "#0f0a21";
    ctx.fillRect(0, 0, 768, 432);

    ["#f87171", "#fbbf24", "#a3e635"].forEach((col, i) => {
      ctx.beginPath();
      ctx.arc(34 + i * 22, 28, 6, 0, Math.PI * 2);
      ctx.fillStyle = col;
      ctx.fill();
    });

    ctx.fillStyle = "#b6a3cf";
    ctx.font = "500 16px 'JetBrains Mono', monospace";
    ctx.fillText("gokulnath_ai_pipeline.py", 112, 33);

    const lines = [
      { c: "#d8b4fe", t: "import pandas as pd" },
      { c: "#d8b4fe", t: "import numpy as np" },
      { c: "#64748b", t: "" },
      { c: "#a3e635", t: "df = pd.read_csv('netflix.csv')" },
      { c: "#e2e8f0", t: "df = df.drop_duplicates()" },
      { c: "#e2e8f0", t: "df.fillna('Unknown', inplace=True)" },
      { c: "#38bdf8", t: "insights = analyze_genres(df)" },
      { c: "#a3e635", t: "print('Rows:', len(df))  # ~9,000" }
    ];
    ctx.font = "500 19px 'JetBrains Mono', monospace";
    lines.forEach((ln, i) => {
      ctx.fillStyle = ln.c;
      ctx.fillText(ln.t, 34, 96 + i * 36);
    });

    const panelX = 440;
    roundedRectPath(ctx, panelX, 66, 294, 326, 20);
    ctx.fillStyle = "rgba(157, 78, 221, 0.16)";
    ctx.fill();
    ctx.strokeStyle = "rgba(163, 230, 53, 0.5)";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = "#faf6ff";
    ctx.font = "700 20px 'Syne', sans-serif";
    ctx.fillText("Content Growth", panelX + 24, 108);

    const bars = [0.35, 0.48, 0.62, 0.78, 0.94, 0.86];
    bars.forEach((h, i) => {
      const bx = panelX + 30 + i * 40;
      const bh = h * 195;
      const by = 342 - bh;
      const bg = ctx.createLinearGradient(0, by, 0, 342);
      bg.addColorStop(0, i % 2 === 0 ? "#A3E635" : "#9D4EDD");
      bg.addColorStop(1, "rgba(123,44,191,0.32)");
      roundedRectPath(ctx, bx, by, 26, bh, 8);
      ctx.fillStyle = bg;
      ctx.fill();
    });

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    tex.anisotropy = 4;
    return tex;
  }

  function createNetflixScreenTexture(variant) {
    const c = document.createElement("canvas");
    c.width = 768;
    c.height = 512;
    const ctx = c.getContext("2d");

    const bg = ctx.createLinearGradient(0, 0, 768, 512);
    bg.addColorStop(0, "#1a1130");
    bg.addColorStop(1, "#0d091c");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 768, 512);

    ctx.strokeStyle = variant === 0 ? "#A3E635" : "#9D4EDD";
    ctx.lineWidth = 6;
    roundedRectPath(ctx, 10, 10, 748, 492, 28);
    ctx.stroke();

    ctx.fillStyle = "rgba(255,255,255,0.05)";
    ctx.fillRect(14, 14, 740, 74);

    roundedRectPath(ctx, 36, 30, 16, 40, 4);
    ctx.fillStyle = "#e50914";
    ctx.fill();

    ctx.fillStyle = "#faf6ff";
    ctx.font = "700 26px 'Syne', sans-serif";
    const titles = [
      "Power BI Interactive Dashboard",
      "Python Data Preprocessing",
      "EDA & Statistical Visuals",
      "Genre & Regional Insights"
    ];
    ctx.fillText(titles[variant], 68, 60);

    ctx.fillStyle = "#A3E635";
    ctx.font = "600 16px 'JetBrains Mono', monospace";
    ctx.textAlign = "right";
    ctx.fillText(`0${variant + 1} / 04`, 728, 56);
    ctx.textAlign = "left";

    if (variant === 0) {
      const kpis = [
        { k: "~9,000", v: "Total Records", col: "#A3E635" },
        { k: "69%", v: "Movies Share", col: "#C084FC" },
        { k: "31%", v: "TV Shows", col: "#38BDF8" }
      ];
      kpis.forEach((item, i) => {
        const x = 36 + i * 238;
        roundedRectPath(ctx, x, 112, 220, 104, 18);
        ctx.fillStyle = "rgba(255,255,255,0.06)";
        ctx.fill();
        ctx.fillStyle = item.col;
        ctx.font = "700 40px 'Syne', sans-serif";
        ctx.fillText(item.k, x + 22, 162);
        ctx.fillStyle = "#cbd5e1";
        ctx.font = "500 18px 'Inter', sans-serif";
        ctx.fillText(item.v, x + 22, 194);
      });

      ["SLICER: YEAR ▾", "SLICER: COUNTRY ▾", "SLICER: CONTENT TYPE ▾"].forEach((s, i) => {
        const x = 36 + i * 238;
        roundedRectPath(ctx, x, 236, 220, 42, 12);
        ctx.fillStyle = "rgba(157,78,221,0.24)";
        ctx.fill();
        ctx.fillStyle = "#f3e8ff";
        ctx.font = "600 14px 'JetBrains Mono', monospace";
        ctx.fillText(s, x + 16, 263);
      });

      ctx.beginPath();
      ctx.arc(170, 386, 78, 0, Math.PI * 2);
      ctx.strokeStyle = "#9D4EDD";
      ctx.lineWidth = 28;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(170, 386, 78, -Math.PI * 0.5, Math.PI * 0.88);
      ctx.strokeStyle = "#A3E635";
      ctx.lineWidth = 28;
      ctx.stroke();

      ctx.fillStyle = "#fff";
      ctx.textAlign = "center";
      ctx.font = "700 22px 'JetBrains Mono', monospace";
      ctx.fillText("69 / 31", 170, 394);
      ctx.textAlign = "left";

      roundedRectPath(ctx, 300, 300, 432, 174, 18);
      ctx.fillStyle = "rgba(255,255,255,0.04)";
      ctx.fill();
      ctx.beginPath();
      [445, 432, 412, 376, 336, 326, 355].forEach((py, i) => {
        const px = 332 + i * 60;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.strokeStyle = "#A3E635";
      ctx.lineWidth = 5;
      ctx.stroke();
      ctx.fillStyle = "#cbd5e1";
      ctx.font = "600 16px 'JetBrains Mono', monospace";
      ctx.fillText("RELEASE VOLUME TREND (2015–2021)", 324, 330);
    } else if (variant === 1) {
      const code = [
        "# 1. Load & Inspect ~9,000 Netflix Titles",
        "df = pd.read_csv('netflix_titles.csv')",
        "print(df.shape)  # (8807, 12)",
        "",
        "# 2. Deduplication & Missing Value Handling",
        "df.drop_duplicates(inplace=True)",
        "df['country'].fillna('Unknown', inplace=True)",
        "df['rating'].fillna(df['rating'].mode()[0], inplace=True)",
        "",
        "# 3. Date Standardization & Feature Extraction",
        "df['date_added'] = pd.to_datetime(df['date_added'].str.strip())",
        "df['year_added'] = df['date_added'].dt.year"
      ];
      ctx.font = "500 20px 'JetBrains Mono', monospace";
      code.forEach((ln, i) => {
        ctx.fillStyle = ln.startsWith("#") ? "#A3E635" : "#e2e8f0";
        ctx.fillText(ln, 44, 134 + i * 29);
      });
    } else if (variant === 2) {
      roundedRectPath(ctx, 36, 114, 336, 356, 18);
      ctx.fillStyle = "rgba(255,255,255,0.05)";
      ctx.fill();
      ctx.fillStyle = "#e2e8f0";
      ctx.font = "600 18px 'Syne', sans-serif";
      ctx.fillText("Top Content Countries", 56, 150);

      [
        { n: "USA", w: 230, c: "#9D4EDD" },
        { n: "India", w: 175, c: "#A3E635" },
        { n: "UK", w: 120, c: "#38BDF8" },
        { n: "Canada", w: 88, c: "#C084FC" },
        { n: "France", w: 72, c: "#84CC16" }
      ].forEach((item, i) => {
        const y = 186 + i * 52;
        ctx.fillStyle = "#cbd5e1";
        ctx.font = "500 16px 'Inter', sans-serif";
        ctx.fillText(item.n, 56, y + 18);
        roundedRectPath(ctx, 126, y, item.w, 26, 8);
        ctx.fillStyle = item.c;
        ctx.fill();
      });

      roundedRectPath(ctx, 396, 114, 336, 356, 18);
      ctx.fillStyle = "rgba(255,255,255,0.05)";
      ctx.fill();
      ctx.fillStyle = "#e2e8f0";
      ctx.font = "600 18px 'Syne', sans-serif";
      ctx.fillText("Genre × Year Heatmap", 418, 150);

      const shades = ["#1e1b4b", "#4c1d95", "#9D4EDD", "#84cc16", "#a3e635"];
      for (let r = 0; r < 5; r++) {
        for (let col = 0; col < 5; col++) {
          const val = (r * 3 + col * 2) % shades.length;
          roundedRectPath(ctx, 418 + col * 58, 178 + r * 54, 48, 42, 8);
          ctx.fillStyle = shades[val];
          ctx.fill();
        }
      }
    } else {
      [
        { t: "Global Surge", d: "Sharp release acceleration between 2016 and 2019 across both Movies and TV Shows.", c: "#A3E635" },
        { t: "India & USA Lead", d: "US leads overall catalog volume, with India emerging as a top global film contributor.", c: "#9D4EDD" },
        { t: "Genre Patterns", d: "International Movies, Dramas, and Comedies dominate audience catalog offerings.", c: "#38BDF8" }
      ].forEach((item, i) => {
        const y = 118 + i * 120;
        roundedRectPath(ctx, 40, y, 688, 102, 20);
        ctx.fillStyle = "rgba(255,255,255,0.06)";
        ctx.fill();
        ctx.fillStyle = item.c;
        roundedRectPath(ctx, 40, y, 10, 102, 5);
        ctx.fill();
        ctx.fillStyle = "#faf6ff";
        ctx.font = "700 26px 'Syne', sans-serif";
        ctx.fillText(item.t, 76, y + 40);
        ctx.fillStyle = "#cbd5e1";
        ctx.font = "400 20px 'Inter', sans-serif";
        ctx.fillText(item.d, 76, y + 74);
      });
    }

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    tex.anisotropy = 4;
    return tex;
  }

  function createMilestoneSignTexture(date, title, org, col) {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 240;
    const ctx = c.getContext("2d");

    const grad = ctx.createLinearGradient(0, 0, 512, 240);
    grad.addColorStop(0, "#1c1233");
    grad.addColorStop(1, "#0e0a1d");
    roundedRectPath(ctx, 8, 8, 496, 224, 28);
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.strokeStyle = col;
    ctx.lineWidth = 5;
    ctx.stroke();

    ctx.fillStyle = col;
    ctx.font = "700 22px 'JetBrains Mono', monospace";
    ctx.fillText(date, 34, 62);

    ctx.fillStyle = "#faf6ff";
    ctx.font = "700 32px 'Syne', sans-serif";
    ctx.fillText(title, 34, 122);

    ctx.fillStyle = "#dfd3ee";
    ctx.font = "500 23px 'Inter', sans-serif";
    ctx.fillText(org, 34, 174);

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  /* --------------------------------------------------------------------------
     7. THREE.JS DISTINCT SCENE BUILDER
     -------------------------------------------------------------------------- */
  function buildThreeScene() {
    if (!window.THREE) {
      state.hybridAvatar = true;
      return null;
    }

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas: dom.canvas,
        antialias: true,
        alpha: true,
        powerPreference: "high-performance"
      });
    } catch (_) {
      state.hybridAvatar = true;
      return null;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.02;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(LIGHTING_PRESETS.dusk.fogColor, LIGHTING_PRESETS.dusk.fogDensity);

    const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 80);
    camera.position.set(0, 1.32, 7.1);

    // ---- Lighting ----
    const hemiLight = new THREE.HemisphereLight(
      LIGHTING_PRESETS.dusk.hemiSky,
      LIGHTING_PRESETS.dusk.hemiGround,
      LIGHTING_PRESETS.dusk.hemiInt
    );
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(LIGHTING_PRESETS.dusk.keyColor, LIGHTING_PRESETS.dusk.keyInt);
    keyLight.position.set(4.5, 6.8, 5.2);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    scene.add(keyLight);

    const rimPurple = new THREE.PointLight(LIGHTING_PRESETS.dusk.rimPurpleColor, LIGHTING_PRESETS.dusk.rimPurpleInt, 20);
    rimPurple.position.set(-4.4, 2.8, 2.4);
    scene.add(rimPurple);

    const rimLime = new THREE.PointLight(LIGHTING_PRESETS.dusk.rimLimeColor, LIGHTING_PRESETS.dusk.rimLimeInt, 20);
    rimLime.position.set(4.6, 2.0, -1.5);
    scene.add(rimLime);

    // ---- Seamless Studio Ground Disc ----
    const floorMat = new THREE.MeshStandardMaterial({
      color: LIGHTING_PRESETS.dusk.floorColor,
      roughness: 0.78,
      metalness: 0.12,
      transparent: true,
      opacity: LIGHTING_PRESETS.dusk.floorOpacity
    });
    const floor = new THREE.Mesh(new THREE.CircleGeometry(24, 64), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.35;
    floor.receiveShadow = true;
    scene.add(floor);

    const floorRingMat = new THREE.MeshBasicMaterial({ color: 0xa855f7, transparent: true, opacity: 0.16 });
    [2.6, 4.6, 7.0].forEach((r) => {
      const ring = new THREE.Mesh(new THREE.RingGeometry(r - 0.02, r + 0.02, 72), floorRingMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = -0.34;
      scene.add(ring);
    });

    // ---- Floating Atmospheric Particle Dust ----
    const pCount = 320;
    const pPos = new Float32Array(pCount * 3);
    const pSeed = new Float32Array(pCount);
    for (let i = 0; i < pCount; i++) {
      pPos[i * 3] = (Math.random() - 0.5) * 24;
      pPos[i * 3 + 1] = Math.random() * 7.2 - 0.4;
      pPos[i * 3 + 2] = (Math.random() - 0.5) * 16 - 1;
      pSeed[i] = Math.random() * Math.PI * 2;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
    const pMat = new THREE.PointsMaterial({
      color: LIGHTING_PRESETS.dusk.particleColor,
      size: 0.058,
      transparent: true,
      opacity: LIGHTING_PRESETS.dusk.particleOpacity,
      depthWrite: false
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // ---- SCENE A: INTRO — Minimal Editorial Spotlight Rings + Subtle Glass Neural Orb ----
    const heroGroup = new THREE.Group();
    heroGroup.position.set(0, 1.18, -3.2);
    scene.add(heroGroup);

    // Ultra-subtle low-opacity geodesic glass sphere behind hero typography
    const heroTorus = new THREE.Mesh(
      new THREE.IcosahedronGeometry(2.05, 2),
      new THREE.MeshBasicMaterial({
        color: 0x8b5cf6,
        wireframe: true,
        transparent: true,
        opacity: 0.14
      })
    );
    heroGroup.add(heroTorus);

    // Soft concentric studio spotlight rings (clean, balanced, zero clutter)
    const heroOuterRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.95, 0.014, 12, 128),
      new THREE.MeshBasicMaterial({ color: 0xa3e635, transparent: true, opacity: 0.24 })
    );
    heroOuterRing.rotation.set(0.32, 0.18, 0);
    heroGroup.add(heroOuterRing);

    const heroInnerRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.38, 0.012, 12, 128),
      new THREE.MeshBasicMaterial({ color: 0xc084fc, transparent: true, opacity: 0.22 })
    );
    heroInnerRing.rotation.set(-0.42, -0.22, 0.12);
    heroGroup.add(heroInnerRing);

    // A handful of calm, minimal orbiting ambient dots
    const heroShards = [];
    const shardGeo = new THREE.SphereGeometry(0.06, 12, 12);
    for (let i = 0; i < 6; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? 0xa3e635 : 0xc084fc,
        transparent: true,
        opacity: 0.45
      });
      const m = new THREE.Mesh(shardGeo, mat);
      const a = (i / 6) * Math.PI * 2;
      m.userData = { angle: a, rad: 2.95, yOff: (i % 2 === 0 ? 0.35 : -0.35) };
      heroGroup.add(m);
      heroShards.push(m);
    }

    // ---- SCENE B: CHARACTER CENTERPIECE (Spotlit ONLY in 02 ABOUT & 07 CONTACT) ----
    const charGroup = new THREE.Group();
    charGroup.position.set(1.95, 1.22, 0);
    scene.add(charGroup);

    const plinthGroup = new THREE.Group();
    plinthGroup.position.y = -1.28;
    const plinthMain = new THREE.Mesh(
      new THREE.CylinderGeometry(1.02, 1.18, 0.24, 48),
      new THREE.MeshStandardMaterial({ color: 0x17102a, metalness: 0.6, roughness: 0.32 })
    );
    plinthGroup.add(plinthMain);
    const plinthGlow = new THREE.Mesh(
      new THREE.TorusGeometry(1.05, 0.025, 16, 64),
      new THREE.MeshBasicMaterial({ color: 0xa3e635 })
    );
    plinthGlow.rotation.x = Math.PI / 2;
    plinthGlow.position.y = 0.13;
    plinthGroup.add(plinthGlow);
    charGroup.add(plinthGroup);

    const haloPurple = new THREE.Mesh(
      new THREE.TorusGeometry(1.44, 0.026, 16, 96),
      new THREE.MeshStandardMaterial({
        color: 0xa855f7,
        emissive: 0x7b2cbf,
        emissiveIntensity: 0.95,
        roughness: 0.22,
        metalness: 0.6
      })
    );
    haloPurple.position.set(0, 0.05, -0.35);
    haloPurple.rotation.set(0.32, -0.22, 0.1);
    charGroup.add(haloPurple);

    const haloLime = new THREE.Mesh(
      new THREE.TorusGeometry(1.68, 0.018, 12, 96),
      new THREE.MeshStandardMaterial({
        color: 0xa3e635,
        emissive: 0x84cc16,
        emissiveIntensity: 0.95,
        roughness: 0.2,
        metalness: 0.5
      })
    );
    haloLime.position.set(0, 0.05, -0.42);
    haloLime.rotation.set(-0.42, 0.35, -0.15);
    charGroup.add(haloLime);

    const backingRim = new THREE.Mesh(
      new THREE.TorusGeometry(1.17, 0.022, 14, 64),
      new THREE.MeshStandardMaterial({
        color: 0xd8b4fe,
        emissive: 0x7b2cbf,
        emissiveIntensity: 0.8,
        roughness: 0.2
      })
    );
    backingRim.position.set(0, -0.02, -0.24);
    charGroup.add(backingRim);

    const waveOrb = new THREE.Mesh(
      new THREE.SphereGeometry(0.14, 24, 24),
      new THREE.MeshStandardMaterial({ color: 0xa3e635, emissive: 0x84cc16, emissiveIntensity: 0.95 })
    );
    waveOrb.position.set(1.22, 0.55, 0.4);
    waveOrb.visible = false;
    charGroup.add(waveOrb);

    // Hybrid avatar loader: WebGL on http/https, projected CSS 3D rig on file://
    const isFileProtocol = window.location.protocol === "file:";
    if (isFileProtocol) {
      state.hybridAvatar = true;
    } else {
      const loader = new THREE.TextureLoader();
      loader.load(
        "assets/avatar-cutout.png",
        (colorTex) => {
          colorTex.encoding = THREE.sRGBEncoding;
          colorTex.anisotropy = 8;
          const geo = new THREE.PlaneGeometry(2.38, 2.38, 64, 64);
          const mat = new THREE.MeshStandardMaterial({
            map: colorTex,
            transparent: true,
            alphaTest: 0.06,
            roughness: 0.84,
            metalness: 0.0
          });
          loader.load("assets/avatar-depth.png", (depthTex) => {
            mat.displacementMap = depthTex;
            mat.displacementScale = 0.28;
            mat.displacementBias = -0.05;
            mat.needsUpdate = true;
          }, undefined, () => {});
          const avatarMesh = new THREE.Mesh(geo, mat);
          avatarMesh.position.set(0, 0, 0.06);
          charGroup.add(avatarMesh);
        },
        undefined,
        () => { state.hybridAvatar = true; }
      );
    }

    // ---- GIANT PRESSABLE 3D MECHANICAL KEYCAP (AI / GA) ----
    const keycapGroup = new THREE.Group();
    keycapGroup.position.set(3.45, 0.42, 0.72);
    keycapGroup.rotation.set(0.24, -0.52, -0.08);
    scene.add(keycapGroup);

    const switchBase = new THREE.Mesh(
      new THREE.BoxGeometry(1.42, 0.32, 1.42),
      new THREE.MeshStandardMaterial({ color: 0x110c24, metalness: 0.5, roughness: 0.45 })
    );
    switchBase.position.y = -0.28;
    keycapGroup.add(switchBase);

    const collarMat = new THREE.MeshBasicMaterial({ color: 0xa3e635, transparent: true, opacity: 0.9 });
    const collar = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.1, 1.24), collarMat);
    collar.position.y = -0.08;
    keycapGroup.add(collar);

    const keycapHead = new THREE.Group();
    keycapGroup.add(keycapHead);

    const sideMat = new THREE.MeshStandardMaterial({ color: 0x1f143b, metalness: 0.35, roughness: 0.35 });
    const topMat = new THREE.MeshStandardMaterial({
      map: createKeycapTopTexture("AI"),
      roughness: 0.28,
      metalness: 0.18,
      emissive: 0x261548,
      emissiveIntensity: 0.42
    });
    const frontMat = new THREE.MeshStandardMaterial({ map: createKeycapFrontTexture(), roughness: 0.34 });
    const capBody = new THREE.Mesh(
      new THREE.BoxGeometry(1.22, 0.62, 1.22),
      [sideMat, sideMat, topMat, sideMat, frontMat, sideMat]
    );
    capBody.position.y = 0.24;
    capBody.userData.interactive = "keycap";
    keycapHead.add(capBody);

    const shockwaveMat = new THREE.MeshBasicMaterial({
      color: 0xa3e635,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide
    });
    const shockwave = new THREE.Mesh(new THREE.RingGeometry(0.6, 0.72, 48), shockwaveMat);
    shockwave.rotation.x = -Math.PI / 2;
    shockwave.position.y = -0.12;
    keycapGroup.add(shockwave);

    // ---- SCENE C: 03 CRAFT — WIDE 3D STUDIO WORKSTATION + 7 EXPANDING SKILL BADGES ----
    const craftGroup = new THREE.Group();
    craftGroup.position.set(-1.35, 0.0, 0.0);
    scene.add(craftGroup);

    const desk = new THREE.Mesh(
      new THREE.BoxGeometry(3.7, 0.14, 1.65),
      new THREE.MeshStandardMaterial({ color: 0x1a1233, metalness: 0.5, roughness: 0.22, transparent: true, opacity: 0.9 })
    );
    desk.position.set(0.15, 0.18, 0.4);
    craftGroup.add(desk);

    const deskEdge = new THREE.Mesh(
      new THREE.BoxGeometry(3.72, 0.035, 0.045),
      new THREE.MeshBasicMaterial({ color: 0xa3e635 })
    );
    deskEdge.position.set(0.15, 0.18, 1.24);
    craftGroup.add(deskEdge);

    const monStand = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.16, 0.46, 20),
      new THREE.MeshStandardMaterial({ color: 0x2c1f4d, metalness: 0.75, roughness: 0.25 })
    );
    monStand.position.set(0.15, 0.44, 0.06);
    craftGroup.add(monStand);

    const monFrame = new THREE.Mesh(
      new THREE.BoxGeometry(2.35, 1.32, 0.07),
      new THREE.MeshStandardMaterial({ color: 0x120c26, metalness: 0.6, roughness: 0.3 })
    );
    monFrame.position.set(0.15, 1.22, 0.06);
    monFrame.rotation.x = -0.06;
    craftGroup.add(monFrame);

    const monScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(2.2, 1.2),
      new THREE.MeshBasicMaterial({ map: createMonitorTexture() })
    );
    monScreen.position.set(0.15, 1.22, 0.102);
    monScreen.rotation.x = -0.06;
    craftGroup.add(monScreen);

    const kb = new THREE.Mesh(
      new THREE.BoxGeometry(1.02, 0.06, 0.34),
      new THREE.MeshStandardMaterial({ color: 0x241744, metalness: 0.45, roughness: 0.35 })
    );
    kb.position.set(0.15, 0.28, 0.85);
    craftGroup.add(kb);

    const skillBadges = [];
    SKILL_DATA.forEach((skill, idx) => {
      const badgeGroup = new THREE.Group();
      const bTex = createSkillBadgeTexture(skill);
      const cardMesh = new THREE.Mesh(
        new THREE.BoxGeometry(1.1, 0.64, 0.06),
        [
          new THREE.MeshStandardMaterial({ color: skill.color, roughness: 0.32 }),
          new THREE.MeshStandardMaterial({ color: skill.color, roughness: 0.32 }),
          new THREE.MeshStandardMaterial({ color: skill.color, roughness: 0.32 }),
          new THREE.MeshStandardMaterial({ color: skill.color, roughness: 0.32 }),
          new THREE.MeshBasicMaterial({ map: bTex }),
          new THREE.MeshBasicMaterial({ map: bTex })
        ]
      );
      badgeGroup.add(cardMesh);
      craftGroup.add(badgeGroup);
      skillBadges.push({ group: badgeGroup, angle: (idx / SKILL_DATA.length) * Math.PI * 2, baseR: 2.35 + (idx % 2) * 0.45 });
    });

    // ---- SCENE D: 04 AI FOCUS — HUGE ROTATING HOLOGRAPHIC 3D NEURAL NETWORK SPHERE ----
    const neuralGroup = new THREE.Group();
    neuralGroup.position.set(0.0, 1.25, -1.65);
    scene.add(neuralGroup);

    const outerGeo = new THREE.IcosahedronGeometry(2.15, 2);
    const coreIco = new THREE.Mesh(
      outerGeo,
      new THREE.MeshBasicMaterial({ color: 0xa855f7, wireframe: true, transparent: true, opacity: 0.42 })
    );
    neuralGroup.add(coreIco);

    const innerIco = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.15, 1),
      new THREE.MeshBasicMaterial({ color: 0xa3e635, wireframe: true, transparent: true, opacity: 0.65 })
    );
    neuralGroup.add(innerIco);

    const innerSphere = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.46, 2),
      new THREE.MeshStandardMaterial({
        color: 0xa3e635,
        emissive: 0x84cc16,
        emissiveIntensity: 1.4,
        roughness: 0.15,
        metalness: 0.4
      })
    );
    neuralGroup.add(innerSphere);

    // Build synaptic glowing nodes + connecting neural pulse lines
    const nNodes = 42;
    const nodePositions = [];
    const nodeGeo = new THREE.SphereGeometry(0.068, 12, 12);
    const nodeMatP = new THREE.MeshBasicMaterial({ color: 0xd8b4fe });
    const nodeMatL = new THREE.MeshBasicMaterial({ color: 0xa3e635 });
    for (let i = 0; i < nNodes; i++) {
      const phi = Math.acos(1 - 2 * ((i + 0.5) / nNodes));
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 1.65 + (i % 3) * 0.25;
      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.cos(phi);
      const z = r * Math.sin(phi) * Math.sin(theta);
      nodePositions.push(new THREE.Vector3(x, y, z));
      const dot = new THREE.Mesh(nodeGeo, i % 3 === 0 ? nodeMatL : nodeMatP);
      dot.position.set(x, y, z);
      neuralGroup.add(dot);
    }

    const linePts = [];
    for (let i = 0; i < nNodes; i++) {
      for (let j = i + 1; j < nNodes; j++) {
        if (nodePositions[i].distanceTo(nodePositions[j]) < 1.38) {
          linePts.push(nodePositions[i].x, nodePositions[i].y, nodePositions[i].z);
          linePts.push(nodePositions[j].x, nodePositions[j].y, nodePositions[j].z);
        }
      }
    }
    const synGeo = new THREE.BufferGeometry();
    synGeo.setAttribute("position", new THREE.Float32BufferAttribute(linePts, 3));
    const synLines = new THREE.LineSegments(
      synGeo,
      new THREE.LineBasicMaterial({ color: 0xa3e635, transparent: true, opacity: 0.34 })
    );
    neuralGroup.add(synLines);

    const synapseRing1 = new THREE.Mesh(
      new THREE.TorusGeometry(2.65, 0.018, 12, 96),
      new THREE.MeshBasicMaterial({ color: 0xa3e635, transparent: true, opacity: 0.72 })
    );
    synapseRing1.rotation.set(0.85, 0.35, 0);
    neuralGroup.add(synapseRing1);

    const synapseRing2 = new THREE.Mesh(
      new THREE.TorusGeometry(3.0, 0.016, 12, 96),
      new THREE.MeshBasicMaterial({ color: 0xa855f7, transparent: true, opacity: 0.7 })
    );
    synapseRing2.rotation.set(-0.6, 0.8, 0.4);
    neuralGroup.add(synapseRing2);

    // ---- SCENE E: 05 WORK — TILTED 3D FLOATING SCREEN STACK ----
    const workGroup = new THREE.Group();
    workGroup.position.set(1.65, 1.25, -0.35);
    scene.add(workGroup);

    const workScreens = [];
    for (let i = 0; i < 4; i++) {
      const tex = createNetflixScreenTexture(i);
      const frame = new THREE.Mesh(
        new THREE.BoxGeometry(3.2, 2.12, 0.06),
        [
          new THREE.MeshStandardMaterial({ color: 0x20153d, roughness: 0.35, metalness: 0.6 }),
          new THREE.MeshStandardMaterial({ color: 0x20153d, roughness: 0.35, metalness: 0.6 }),
          new THREE.MeshStandardMaterial({ color: 0x20153d, roughness: 0.35, metalness: 0.6 }),
          new THREE.MeshStandardMaterial({ color: 0x20153d, roughness: 0.35, metalness: 0.6 }),
          new THREE.MeshBasicMaterial({ map: tex }),
          new THREE.MeshStandardMaterial({ color: 0x130c26, roughness: 0.4, metalness: 0.5 })
        ]
      );
      frame.userData.interactive = "workScreen";
      frame.userData.screenIdx = i;
      workGroup.add(frame);
      workScreens.push(frame);
    }

    // ---- SCENE F: 06 PATH — GLOWING SIDE-TRACKING 3D TIMELINE RAIL ----
    const timelineGroup = new THREE.Group();
    timelineGroup.position.set(0, -0.05, -1.7);
    scene.add(timelineGroup);

    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-4.8, 0.1, 0.35),
      new THREE.Vector3(-1.6, 0.28, -0.1),
      new THREE.Vector3(1.6, 0.28, -0.1),
      new THREE.Vector3(4.8, 0.1, 0.35)
    ]);
    const rail = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 72, 0.052, 12, false),
      new THREE.MeshBasicMaterial({ color: 0xa855f7 })
    );
    timelineGroup.add(rail);

    const traveler = new THREE.Mesh(
      new THREE.SphereGeometry(0.18, 24, 24),
      new THREE.MeshBasicMaterial({ color: 0xa3e635 })
    );
    timelineGroup.add(traveler);

    const travelerHalo = new THREE.Mesh(
      new THREE.RingGeometry(0.26, 0.34, 32),
      new THREE.MeshBasicMaterial({ color: 0xa3e635, transparent: true, opacity: 0.7, side: THREE.DoubleSide })
    );
    travelerHalo.rotation.x = -Math.PI / 2;
    timelineGroup.add(travelerHalo);

    const milestoneSigns = [];
    [
      { t: 0.18, date: "DEC 2025 – AUG 2026", title: "Cognizant", org: "Healthcare Claims", col: "#A3E635" },
      { t: 0.50, date: "CERTIFICATION", title: "Python Prog.", org: "Livewire, Coimbatore", col: "#C084FC" },
      { t: 0.82, date: "2022 – 2025", title: "B.Sc. IT", org: "GAC Coimbatore · 7.1", col: "#A855F7" }
    ].forEach((m) => {
      const p = curve.getPoint(m.t);
      const pillar = new THREE.Mesh(
        new THREE.CylinderGeometry(0.055, 0.055, 1.5, 16),
        new THREE.MeshBasicMaterial({ color: m.col, transparent: true, opacity: 0.85 })
      );
      pillar.position.set(p.x, p.y + 0.75, p.z);
      timelineGroup.add(pillar);

      const sign = new THREE.Mesh(
        new THREE.PlaneGeometry(1.9, 0.88),
        new THREE.MeshBasicMaterial({ map: createMilestoneSignTexture(m.date, m.title, m.org, m.col), transparent: true })
      );
      sign.position.set(p.x, p.y + 1.72, p.z + 0.08);
      timelineGroup.add(sign);
      milestoneSigns.push(sign);
    });

    // ---- Raycaster for interactive clicks ----
    const raycaster = new THREE.Raycaster();
    const pointerNDC = new THREE.Vector2();
    const clickableMeshes = [capBody, ...workScreens];

    function checkHover3D(clientX, clientY) {
      pointerNDC.x = (clientX / window.innerWidth) * 2 - 1;
      pointerNDC.y = -(clientY / window.innerHeight) * 2 + 1;
      raycaster.setFromCamera(pointerNDC, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      if (hits.length > 0) {
        const hit = hits[0].object;
        if (hit.userData.interactive === "keycap" && keycapGroup.visible && keycapGroup.scale.x > 0.25) {
          cursor.hover3DLabel = "PRESS";
          return hit;
        }
        if (hit.userData.interactive === "workScreen" && workGroup.visible && workGroup.scale.x > 0.25) {
          cursor.hover3DLabel = "VIEW";
          return hit;
        }
      }
      cursor.hover3DLabel = "";
      return null;
    }

    let dragStartX = 0;
    let dragStartY = 0;
    dom.canvas.addEventListener("pointerdown", (e) => {
      state.isDragging = true;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      state.lastDragX = e.clientX;
      state.lastDragY = e.clientY;
      dom.cursorRing.classList.add("is-dragging");
      cursor.setLabel("DRAG");
    });

    window.addEventListener("pointermove", (e) => {
      if (state.isDragging) {
        const dx = e.clientX - state.lastDragX;
        const dy = e.clientY - state.lastDragY;
        state.lastDragX = e.clientX;
        state.lastDragY = e.clientY;
        state.dragTargetYaw = clamp(state.dragTargetYaw - dx * 0.0045, -0.55, 0.55);
        state.dragTargetPitch = clamp(state.dragTargetPitch - dy * 0.003, -0.25, 0.28);
      } else {
        checkHover3D(e.clientX, e.clientY);
      }
    }, { passive: true });

    window.addEventListener("pointerup", (e) => {
      if (!state.isDragging) return;
      state.isDragging = false;
      dom.cursorRing.classList.remove("is-dragging");
      cursor.setLabel(cursor.hover3DLabel || "");

      if (Math.hypot(e.clientX - dragStartX, e.clientY - dragStartY) < 6) {
        const hit = checkHover3D(e.clientX, e.clientY);
        if (hit) {
          if (hit.userData.interactive === "keycap") {
            state.keycapVel = -0.36;
            state.keycapPulse = 1.0;
            showToast("AI Keycap activated — Scroll to explore each 3D scene");
          } else if (hit.userData.interactive === "workScreen") {
            selectWorkScreen(hit.userData.screenIdx);
          }
        }
      }
    });

    window.addEventListener("resize", () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });

    // Reusable scratch vectors (zero per-frame allocations!)
    const projVec = new THREE.Vector3();
    const scratchVec = new THREE.Vector3();
    const scratchLook = new THREE.Vector3();
    const scratchScale = new THREE.Vector3();
    const targetFogColor = new THREE.Color();
    const targetHemiSky = new THREE.Color();
    const targetHemiGround = new THREE.Color();
    const targetKeyColor = new THREE.Color();
    const targetRimP = new THREE.Color();
    const targetRimL = new THREE.Color();
    const targetFloor = new THREE.Color();
    const targetParticle = new THREE.Color();

    const curCamPos = new THREE.Vector3(0, 1.32, 7.1);
    const curLookAt = new THREE.Vector3(0, 1.05, 0);

    function lerpKeyframes(tExact) {
      const idx = clamp(Math.floor(tExact), 0, TOTAL_CHAPTERS - 2);
      const frac = smoothstep(clamp(tExact - idx, 0, 1));
      const a = CAMERA_KEYFRAMES[idx];
      const b = CAMERA_KEYFRAMES[idx + 1];
      const mobile = window.innerWidth < 860;

      // Dynamic side-tracking pan along glowing 3D timeline rail when inside chapter 06 (PATH)!
      const pathProgress = clamp((tExact - 4.4) / 1.2, 0, 1);
      const pathPanX = (pathProgress - 0.5) * 4.2 * lerp(a.timelineVis, b.timelineVis, frac);

      return {
        camPos: [
          lerp(a.camPos[0], b.camPos[0], frac) + pathPanX,
          lerp(a.camPos[1], b.camPos[1], frac) + (mobile ? 0.55 : 0),
          lerp(a.camPos[2], b.camPos[2], frac) + (mobile ? 2.4 : 0)
        ],
        lookAt: [
          (mobile ? 0 : lerp(a.lookAt[0], b.lookAt[0], frac)) + pathPanX * 0.72,
          lerp(a.lookAt[1], b.lookAt[1], frac) - (mobile ? 0.3 : 0),
          lerp(a.lookAt[2], b.lookAt[2], frac)
        ],
        charPos: [
          lerp(a.charPos[0], b.charPos[0], frac) - (mobile ? 1.55 : 0),
          lerp(a.charPos[1], b.charPos[1], frac) + (mobile ? 0.65 : 0),
          lerp(a.charPos[2], b.charPos[2], frac)
        ],
        charScale: lerp(a.charScale, b.charScale, frac) * (mobile ? 0.78 : 1.0),
        charRotY: lerp(a.charRotY, b.charRotY, frac),
        charOpacity: lerp(a.charOpacity, b.charOpacity, frac),
        heroVis: lerp(a.heroVis, b.heroVis, frac),
        keycapVis: lerp(a.keycapVis, b.keycapVis, frac),
        workstationVis: lerp(a.workstationVis, b.workstationVis, frac),
        neuralVis: lerp(a.neuralVis, b.neuralVis, frac),
        workStackVis: lerp(a.workStackVis, b.workStackVis, frac),
        timelineVis: lerp(a.timelineVis, b.timelineVis, frac)
      };
    }

    function update(dt, elapsed) {
      // Lighting morphing
      const preset = LIGHTING_PRESETS[state.theme];
      const lRate = clamp(dt * 3.8, 0, 1);
      scene.fog.color.lerp(targetFogColor.setHex(preset.fogColor), lRate);
      scene.fog.density = lerp(scene.fog.density, preset.fogDensity, lRate);
      hemiLight.color.lerp(targetHemiSky.setHex(preset.hemiSky), lRate);
      hemiLight.groundColor.lerp(targetHemiGround.setHex(preset.hemiGround), lRate);
      hemiLight.intensity = lerp(hemiLight.intensity, preset.hemiInt, lRate);
      keyLight.color.lerp(targetKeyColor.setHex(preset.keyColor), lRate);
      keyLight.intensity = lerp(keyLight.intensity, preset.keyInt, lRate);
      rimPurple.color.lerp(targetRimP.setHex(preset.rimPurpleColor), lRate);
      rimPurple.intensity = lerp(rimPurple.intensity, preset.rimPurpleInt, lRate);
      rimLime.color.lerp(targetRimL.setHex(preset.rimLimeColor), lRate);
      rimLime.intensity = lerp(rimLime.intensity, preset.rimLimeInt, lRate);
      floorMat.color.lerp(targetFloor.setHex(preset.floorColor), lRate);
      floorMat.opacity = lerp(floorMat.opacity, preset.floorOpacity, lRate);
      pMat.color.lerp(targetParticle.setHex(preset.particleColor), lRate);
      pMat.opacity = lerp(pMat.opacity, preset.particleOpacity, lRate);

      const tExact = state.scrollCurrent * (TOTAL_CHAPTERS - 1);
      const kf = lerpKeyframes(tExact);

      if (!state.isDragging) {
        state.dragTargetYaw = lerp(state.dragTargetYaw, 0, dt * 1.4);
        state.dragTargetPitch = lerp(state.dragTargetPitch, 0, dt * 1.4);
      }
      state.dragYaw = lerp(state.dragYaw, state.dragTargetYaw, clamp(dt * 6, 0, 1));
      state.dragPitch = lerp(state.dragPitch, state.dragTargetPitch, clamp(dt * 6, 0, 1));

      const px = state.mouseSmoothX * 0.45;
      const py = state.mouseSmoothY * 0.26;

      scratchVec.set(
        kf.camPos[0] + px + Math.sin(state.dragYaw) * 2.1,
        kf.camPos[1] + py + state.dragPitch * 1.5,
        kf.camPos[2] + (Math.cos(state.dragYaw) - 1) * 1.3
      );
      scratchLook.set(kf.lookAt[0], kf.lookAt[1], kf.lookAt[2]);

      const camLerp = state.reducedMotion ? 1 : clamp(dt * 5.2, 0, 1);
      curCamPos.lerp(scratchVec, camLerp);
      curLookAt.lerp(scratchLook, camLerp);
      camera.position.copy(curCamPos);
      camera.lookAt(curLookAt);

      // SCENE A: Minimal editorial spotlight orb & rings (INTRO)
      heroGroup.visible = kf.heroVis > 0.02;
      heroGroup.scale.setScalar(Math.max(0.001, kf.heroVis));
      if (heroGroup.visible) {
        const isDay = state.theme === "day";
        heroTorus.material.color.setHex(isDay ? 0x6d28d9 : 0x9d4edd);
        heroTorus.material.opacity = isDay ? 0.14 : 0.16;
        heroOuterRing.material.opacity = isDay ? 0.26 : 0.24;
        heroInnerRing.material.opacity = isDay ? 0.2 : 0.22;
        heroTorus.rotation.y = elapsed * 0.09;
        heroTorus.rotation.x = elapsed * 0.04;
        heroOuterRing.rotation.z = elapsed * 0.05;
        heroInnerRing.rotation.z = -elapsed * 0.04;
        heroShards.forEach((s, i) => {
          const a = s.userData.angle + elapsed * 0.12;
          s.position.set(
            Math.cos(a) * s.userData.rad,
            s.userData.yOff + Math.sin(elapsed * 0.9 + i) * 0.18,
            Math.sin(a) * 0.85
          );
        });
      }

      // SCENE B: Avatar spotlight (ONLY 02 ABOUT & 07 CONTACT!)
      const bob = Math.sin(elapsed * 1.65) * 0.065;
      charGroup.position.set(kf.charPos[0], kf.charPos[1] + bob, kf.charPos[2]);
      const charVisScale = Math.max(0.001, kf.charScale * kf.charOpacity);
      charGroup.visible = kf.charOpacity > 0.03;
      charGroup.scale.setScalar(charVisScale);
      const waveSwing = state.activeChapter === 6 ? Math.sin(elapsed * 3.2) * 0.055 : 0;
      charGroup.rotation.y = lerp(charGroup.rotation.y, kf.charRotY + state.mouseSmoothX * 0.18, clamp(dt * 4.8, 0, 1));
      charGroup.rotation.x = lerp(charGroup.rotation.x, -state.mouseSmoothY * 0.09, clamp(dt * 4.8, 0, 1));
      charGroup.rotation.z = waveSwing;
      haloPurple.rotation.z = elapsed * 0.24;
      haloLime.rotation.z = -elapsed * 0.2;
      waveOrb.visible = state.activeChapter === 6 && !state.hybridAvatar;

      // Hybrid CSS 3D Avatar Projection (fades smoothly to 0 on non-avatar scenes!)
      if (dom.avatarStage && dom.avatarRig) {
        if (state.hybridAvatar && kf.charOpacity > 0.03) {
          dom.avatarStage.classList.add("is-visible");
          dom.avatarStage.style.opacity = kf.charOpacity.toFixed(3);
          projVec.copy(charGroup.position);
          projVec.project(camera);
          const sx = (projVec.x * 0.5 + 0.5) * window.innerWidth;
          const sy = (-projVec.y * 0.5 + 0.5) * window.innerHeight;
          const dist = Math.max(2.6, camera.position.distanceTo(charGroup.position));
          const pxScale = clamp((6.0 / dist) * kf.charScale * (0.85 + 0.15 * kf.charOpacity), 0.42, 1.35);
          const ry = (kf.charRotY + state.mouseSmoothX * 0.24) * 38;
          const rx = -state.mouseSmoothY * 14;
          const rz = state.activeChapter === 6 ? Math.sin(elapsed * 3.2) * 4 : 0;

          dom.avatarRig.style.transform =
            `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) ` +
            `translate(-50%, -50%) ` +
            `scale(${pxScale.toFixed(3)}) ` +
            `rotateY(${ry.toFixed(2)}deg) rotateX(${rx.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg)`;
        } else {
          dom.avatarStage.classList.remove("is-visible");
          dom.avatarStage.style.opacity = "0";
        }
      }

      // Pressable mechanical keycap
      keycapGroup.scale.setScalar(Math.max(0.001, kf.keycapVis));
      keycapGroup.visible = kf.keycapVis > 0.02;
      if (keycapGroup.visible) {
        const force = -140 * state.keycapPress - 12 * state.keycapVel;
        state.keycapVel += force * dt;
        state.keycapPress += state.keycapVel * dt;
        keycapHead.position.y = state.keycapPress;
        keycapGroup.position.y = 0.42 + Math.sin(elapsed * 1.9 + 0.8) * 0.1;
        keycapGroup.rotation.y = -0.52 + state.mouseSmoothX * 0.14 + Math.sin(elapsed * 0.55) * 0.06;

        if (state.keycapPulse > 0.001) {
          state.keycapPulse = Math.max(0, state.keycapPulse - dt * 1.45);
          shockwave.scale.setScalar(1 + (1 - state.keycapPulse) * 2.5);
          shockwaveMat.opacity = state.keycapPulse * 0.88;
          collarMat.color.setHex(state.keycapPulse > 0.4 ? 0xc084fc : 0xa3e635);
        } else {
          shockwaveMat.opacity = 0;
        }
      }

      // SCENE C: Wide Studio Workstation + Expanding Orbiting Skill Badges (03 CRAFT)
      craftGroup.scale.setScalar(Math.max(0.001, kf.workstationVis));
      craftGroup.visible = kf.workstationVis > 0.02;
      if (craftGroup.visible) {
        const expandFactor = 0.72 + kf.workstationVis * 0.42;
        skillBadges.forEach((item, idx) => {
          const isFocused = state.focusedSkill === idx;
          item.angle += dt * (state.focusedSkill >= 0 ? 0.12 : 0.34);
          const r = item.baseR * expandFactor + (isFocused ? 0.42 : 0);
          item.group.position.set(
            Math.cos(item.angle) * r,
            1.2 + Math.sin(elapsed * 1.45 + idx * 0.9) * 0.28,
            Math.sin(item.angle) * r * 0.65
          );
          item.group.lookAt(camera.position);
          const ts = isFocused ? 1.42 : 1.0;
          scratchScale.set(ts, ts, ts);
          item.group.scale.lerp(scratchScale, clamp(dt * 8, 0, 1));
        });
      }

      // SCENE D: Huge Rotating 3D Neural Network Sphere (04 AI FOCUS)
      neuralGroup.scale.setScalar(Math.max(0.001, kf.neuralVis));
      neuralGroup.visible = kf.neuralVis > 0.02;
      if (neuralGroup.visible) {
        coreIco.rotation.y = elapsed * 0.16;
        coreIco.rotation.x = elapsed * 0.1;
        innerIco.rotation.y = -elapsed * 0.26;
        synLines.rotation.y = elapsed * 0.16;
        synLines.rotation.x = elapsed * 0.1;
        innerSphere.rotation.y = -elapsed * 0.7;
        innerSphere.scale.setScalar(1 + Math.sin(elapsed * 2.8) * 0.14);
        synapseRing1.rotation.z = elapsed * 0.45;
        synapseRing2.rotation.y = -elapsed * 0.36;
      }

      // SCENE E: Tilted 3D Floating Netflix Screen Stack (05 WORK)
      workGroup.scale.setScalar(Math.max(0.001, kf.workStackVis));
      workGroup.visible = kf.workStackVis > 0.02;
      if (workGroup.visible) {
        workGroup.rotation.y = -0.22 + state.mouseSmoothX * 0.18;
        workGroup.rotation.x = 0.08 - state.mouseSmoothY * 0.08;
        workScreens.forEach((mesh, idx) => {
          const order = (idx - state.activeWorkScreen + 4) % 4;
          const gx = order * 0.42 - 0.3;
          const gy = -order * 0.16 + 0.18 + Math.sin(elapsed * 1.3 + idx) * 0.04;
          const gz = -order * 0.62 + 0.6;
          scratchVec.set(gx, gy, gz);
          mesh.position.lerp(scratchVec, clamp(dt * 6.5, 0, 1));
          mesh.rotation.z = lerp(mesh.rotation.z, order * -0.055, clamp(dt * 6.5, 0, 1));
          mesh.rotation.y = lerp(mesh.rotation.y, order === 0 ? 0.02 : -0.1, clamp(dt * 6.5, 0, 1));
        });
      }

      // SCENE F: Side-Tracking Glowing 3D Timeline Rail (06 PATH)
      timelineGroup.scale.setScalar(Math.max(0.001, kf.timelineVis));
      timelineGroup.visible = kf.timelineVis > 0.02;
      if (timelineGroup.visible) {
        const localT = clamp((tExact - 4.45) / 1.1, 0, 1);
        const orbPos = curve.getPoint(lerp(0.14, 0.86, localT));
        traveler.position.copy(orbPos);
        travelerHalo.position.set(orbPos.x, orbPos.y, orbPos.z);
        travelerHalo.scale.setScalar(1 + Math.sin(elapsed * 4.5) * 0.2);
        milestoneSigns.forEach((s) => s.lookAt(camera.position));
      }

      // Atmospheric particles
      const attr = particles.geometry.attributes.position;
      for (let i = 0; i < pCount; i++) {
        attr.array[i * 3 + 1] += Math.sin(elapsed * 0.7 + pSeed[i]) * 0.0016;
      }
      attr.needsUpdate = true;
      particles.rotation.y = elapsed * 0.015;

      renderer.render(scene, camera);
    }

    return { update };
  }

  /* --------------------------------------------------------------------------
     8. OPTIONAL GSAP + SCROLLTRIGGER POLISH
     -------------------------------------------------------------------------- */
  function initGSAPAnimations() {
    if (!window.gsap || state.reducedMotion) return;
    if (window.ScrollTrigger) {
      window.gsap.registerPlugin(window.ScrollTrigger);
      window.gsap.utils.toArray(".stat-tile, .ai-focus-item").forEach((el) => {
        window.gsap.from(el, {
          y: 16,
          opacity: 0,
          duration: 0.65,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            once: true
          }
        });
      });
    }
  }

  /* --------------------------------------------------------------------------
     9. MAIN LOOP & PRELOADER REVEAL
     -------------------------------------------------------------------------- */
  function startPreloader() {
    let pct = 0;
    const step = () => {
      pct = Math.min(100, pct + 20 + Math.random() * 16);
      if (dom.preloaderFill) dom.preloaderFill.style.width = `${pct}%`;
      if (pct < 100) {
        setTimeout(step, 65);
      } else {
        setTimeout(() => {
          if (dom.preloader) dom.preloader.classList.add("is-done");
          const intro = document.getElementById("intro");
          if (intro) intro.classList.add("is-ready");
        }, 160);
      }
    };
    step();
  }

  function boot() {
    initUIEvents();
    cursor.init();
    const threeApp = buildThreeScene();
    initGSAPAnimations();
    startPreloader();

    let lastTime = performance.now();
    function animate(now) {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const elapsed = now / 1000;

      const scrollEase = state.reducedMotion ? 1 : clamp(dt * 6.4, 0, 1);
      state.scrollCurrent = lerp(state.scrollCurrent, state.scrollTarget, scrollEase);
      state.mouseSmoothX = lerp(state.mouseSmoothX, state.mouseX, clamp(dt * 6.0, 0, 1));
      state.mouseSmoothY = lerp(state.mouseSmoothY, state.mouseY, clamp(dt * 6.0, 0, 1));

      updateActiveChapterUI(state.scrollCurrent);
      cursor.tick(dt);
      if (threeApp) threeApp.update(dt, elapsed);

      requestAnimationFrame(animate);
    }

    requestAnimationFrame(animate);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
