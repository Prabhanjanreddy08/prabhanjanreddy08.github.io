// Portfolio interactions, DreamGroup mouse-gathering particles, Fable mouse spotlight, GSAP & GitHub projects
(function () {
  const FALLBACK_SKILLS = [
    "Python",
    "SQL-DBMS",
    "MySQL",
    "TensorFlow",
    "Scikit-Learn",
    "Pandas",
    "NumPy",
    "FastAPI",
    "LangChain",
    "OpenAI API",
    "TypeScript",
    "Next.js",
    "Power BI",
    "Tableau",
    "R Programming",
    "Docker",
    "GitHub",
    "WebRTC",
  ];

  const INTRO_WORDS = [
    { text: "Hey," },
    { text: "I'm" },
    {
      text: "Prabhanjan.",
      className:
        "font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400",
    },
    { text: "A" },
    { text: "Computer" },
    { text: "Science" },
    { text: "graduate" },
    { text: "building" },
    { text: "end-to-end" },
    { text: "machine" },
    { text: "learning" },
    { text: "systems," },
    { text: "RAG" },
    { text: "agents," },
    { text: "and" },
    { text: "data" },
    { text: "pipelines" },
    { text: "with" },
    { text: "Python,", className: "text-white font-medium" },
    { text: "TensorFlow,", className: "text-white font-medium" },
    { text: "FastAPI,", className: "text-white font-medium" },
    { text: "and" },
    { text: "SQL.", className: "text-white font-medium" },
    { text: "From" },
    { text: "AutoML" },
    { text: "analytics" },
    { text: "platforms" },
    { text: "to" },
    { text: "peer-to-peer" },
    { text: "web" },
    { text: "tools," },
    { text: "I" },
    { text: "turn" },
    { text: "complex" },
    { text: "ideas" },
    { text: "into" },
    { text: "fast," },
    { text: "measurable" },
    { text: "products." },
  ];

  // V2 Choreography:
  // 1) 24 multiplayer cursors draw UI & portrait wireframes progressively.
  // 2) 400 miniature cursors swarm together to assemble Prabhanjan's portrait.
  // 3) Interactive mouse pointer ripples/gathers nearby cursors smoothly.
  function initV2CursorStage() {
    const canvas = document.getElementById("particle-canvas");
    const hero = document.getElementById("home");
    const statusText = document.getElementById("v2-status-text");
    const replayBtn = document.getElementById("v2-replay-btn");
    const modeBtn = document.getElementById("v2-mode-btn");
    const heroImg = document.getElementById("hero-portrait-img");
    if (!canvas || !hero) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let wireframeAgents = [];
    let portraitCursors = [];
    let startTime = performance.now();
    let photoMode = false;

    const mouse = {
      x: 0,
      y: 0,
      active: false,
      radius: 170,
    };

    function drawCursorArrow(x, y, angle, scale, fillStyle, strokeStyle) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.scale(scale, scale);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, 12);
      ctx.lineTo(3.4, 9.2);
      ctx.lineTo(5.6, 13.8);
      ctx.lineTo(7.4, 12.9);
      ctx.lineTo(5.1, 8.4);
      ctx.lineTo(9.2, 8.4);
      ctx.closePath();
      ctx.fillStyle = fillStyle;
      ctx.fill();
      if (strokeStyle) {
        ctx.lineWidth = 0.9;
        ctx.strokeStyle = strokeStyle;
        ctx.stroke();
      }
      ctx.restore();
    }

    // Build 24 wireframe paths scaled to hero dimensions
    function buildWireframes() {
      const cx = width * 0.5;
      const pw = Math.min(width * 0.56, 390);
      const ph = pw * (1024 / 858);
      const px = cx - pw * 0.5;
      const py = Math.max(height * 0.19, height - ph * 1.02);

      const leftW = Math.max(120, px - width * 0.08);
      const rightX = px + pw + width * 0.04;
      const rightW = Math.max(120, width - rightX - width * 0.05);

      const defs = [
        // 1-4: Central curved portrait wireframe frame & arch
        { pts: [[px, py + ph], [px, py + ph * 0.38]], color: "rgba(204,255,0,0.34)", tag: "ui_01" },
        { pts: [[px + pw, py + ph], [px + pw, py + ph * 0.38]], color: "rgba(204,255,0,0.34)" },
        { pts: [[px, py + ph * 0.38], [px + pw * 0.15, py + ph * 0.12], [cx, py], [px + pw * 0.85, py + ph * 0.12], [px + pw, py + ph * 0.38]], color: "rgba(204,255,0,0.38)", tag: "arch_03" },
        { pts: [[px - 18, py + ph * 0.52], [px + pw + 18, py + ph * 0.52]], color: "rgba(255,255,255,0.14)" },
        // 5-8: Vertical axis & facial proportion guides
        { pts: [[cx, py - 24], [cx, py + ph + 12]], color: "rgba(255,255,255,0.12)" },
        { pts: [[cx - pw * 0.28, py + ph * 0.36], [cx + pw * 0.28, py + ph * 0.36]], color: "rgba(204,255,0,0.22)", tag: "ml_06" },
        { pts: [[cx - pw * 0.24, py + ph * 0.2], [cx + pw * 0.24, py + ph * 0.2], [cx + pw * 0.24, py + ph * 0.62], [cx - pw * 0.24, py + ph * 0.62], [cx - pw * 0.24, py + ph * 0.2]], color: "rgba(255,255,255,0.14)" },
        { pts: [[width * 0.05, height * 0.14], [width * 0.95, height * 0.14]], color: "rgba(255,255,255,0.12)" },
        // 9-14: Left-side analytics card & chart wireframes
        { pts: [[width * 0.05, height * 0.36], [width * 0.05 + leftW * 0.72, height * 0.36], [width * 0.05 + leftW * 0.72, height * 0.58], [width * 0.05, height * 0.58], [width * 0.05, height * 0.36]], color: "rgba(255,255,255,0.16)" },
        { pts: [[width * 0.07, height * 0.42], [width * 0.07 + leftW * 0.55, height * 0.42]], color: "rgba(204,255,0,0.28)" },
        { pts: [[width * 0.07, height * 0.54], [width * 0.07 + leftW * 0.16, height * 0.48], [width * 0.07 + leftW * 0.34, height * 0.51], [width * 0.07 + leftW * 0.56, height * 0.44]], color: "rgba(204,255,0,0.42)", tag: "data_11" },
        { pts: [[width * 0.05, height * 0.64], [width * 0.05 + leftW * 0.58, height * 0.64], [width * 0.05 + leftW * 0.58, height * 0.78], [width * 0.05, height * 0.78], [width * 0.05, height * 0.64]], color: "rgba(255,255,255,0.14)", tag: "rag_12" },
        { pts: [[width * 0.07, height * 0.69], [width * 0.07 + leftW * 0.42, height * 0.69]], color: "rgba(255,255,255,0.18)" },
        { pts: [[width * 0.07, height * 0.74], [width * 0.07 + leftW * 0.32, height * 0.74]], color: "rgba(204,255,0,0.25)" },
        // 15-20: Right-side pipeline & network wireframes
        { pts: [[rightX, height * 0.34], [rightX + rightW * 0.85, height * 0.34], [rightX + rightW * 0.85, height * 0.56], [rightX, height * 0.56], [rightX, height * 0.34]], color: "rgba(255,255,255,0.16)" },
        { pts: [[rightX + 16, height * 0.41], [rightX + rightW * 0.42, height * 0.41], [rightX + rightW * 0.42, height * 0.5], [rightX + rightW * 0.72, height * 0.5]], color: "rgba(204,255,0,0.36)" },
        { pts: [[rightX + 16, height * 0.49], [rightX + rightW * 0.72, height * 0.39]], color: "rgba(255,255,255,0.15)" },
        { pts: [[rightX, height * 0.62], [rightX + rightW * 0.76, height * 0.62], [rightX + rightW * 0.76, height * 0.77], [rightX, height * 0.77], [rightX, height * 0.62]], color: "rgba(255,255,255,0.14)", tag: "viz_18" },
        { pts: [[rightX + 14, height * 0.72], [rightX + 14, height * 0.66]], color: "rgba(204,255,0,0.38)" },
        { pts: [[rightX + 34, height * 0.72], [rightX + 34, height * 0.64]], color: "rgba(204,255,0,0.38)" },
        // 21-24: Outer frame corner registration brackets
        { pts: [[width * 0.03, height * 0.18], [width * 0.03, height * 0.1], [width * 0.09, height * 0.1]], color: "rgba(204,255,0,0.35)" },
        { pts: [[width * 0.97, height * 0.18], [width * 0.97, height * 0.1], [width * 0.91, height * 0.1]], color: "rgba(204,255,0,0.35)" },
        { pts: [[width * 0.03, height * 0.82], [width * 0.03, height * 0.9], [width * 0.09, height * 0.9]], color: "rgba(255,255,255,0.18)" },
        { pts: [[width * 0.97, height * 0.82], [width * 0.97, height * 0.9], [width * 0.91, height * 0.9]], color: "rgba(255,255,255,0.18)", tag: "ai_24" },
      ];

      wireframeAgents = defs.map((d, idx) => ({
        pts: d.pts,
        color: d.color,
        tag: d.tag || "",
        isLime: idx % 2 === 0,
        delay: (idx % 6) * 0.14,
        duration: 1.45 + (idx % 5) * 0.18,
        progress: 0,
        x: d.pts[0][0],
        y: d.pts[0][1],
      }));
    }

    // Build 400 portrait cursors mapped to sampled coordinates
    function buildPortraitCursors() {
      const rawPoints = Array.isArray(window.PORTRAIT_POINTS_400)
        ? window.PORTRAIT_POINTS_400
        : [];
      const cx = width * 0.5;
      const pw = Math.min(width * 0.62, 420);
      const ph = pw * (1024 / 858);
      const originX = cx - pw * 0.5;
      const originY = Math.max(height * 0.17, height - ph * 1.01);

      portraitCursors = rawPoints.map((pt, i) => {
        const tx = originX + pt[0] * pw;
        const ty = originY + pt[1] * ph;
        const lum = pt[2] || 0.7;

        // Scatter from outer perimeter and hero space
        const edgeAngle = (i / Math.max(1, rawPoints.length)) * Math.PI * 2 + Math.random() * 0.4;
        const dist = Math.max(width, height) * (0.35 + Math.random() * 0.35);
        const sx = cx + Math.cos(edgeAngle) * dist;
        const sy = height * 0.5 + Math.sin(edgeAngle) * dist;

        const isLime = lum > 0.85 || i % 9 === 0;
        return {
          sx,
          sy,
          x: sx,
          y: sy,
          px: sx,
          py: sy,
          tx,
          ty,
          vx: 0,
          vy: 0,
          lum,
          isLime,
          delay: 0.95 + (i % 40) * 0.032 + Math.random() * 0.35,
          scale: 0.48 + lum * 0.34,
          phase: Math.random() * Math.PI * 2,
        };
      });
    }

    function replayChoreography() {
      startTime = performance.now();
      buildWireframes();
      buildPortraitCursors();
      if (statusText) {
        statusText.textContent = "V2 • 24 Cursors Drawing Wireframes...";
      }
    }

    function samplePolyline(pts, t) {
      if (pts.length < 2) return { x: pts[0][0], y: pts[0][1], drawn: pts };
      const segLengths = [];
      let total = 0;
      for (let i = 0; i < pts.length - 1; i++) {
        const len = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
        segLengths.push(len);
        total += len;
      }
      const targetLen = total * Math.max(0, Math.min(1, t));
      let acc = 0;
      const drawn = [pts[0]];
      let curX = pts[0][0];
      let curY = pts[0][1];

      for (let i = 0; i < segLengths.length; i++) {
        const len = segLengths[i];
        if (acc + len <= targetLen) {
          drawn.push(pts[i + 1]);
          acc += len;
          curX = pts[i + 1][0];
          curY = pts[i + 1][1];
        } else {
          const remain = len > 0 ? (targetLen - acc) / len : 0;
          curX = pts[i][0] + (pts[i + 1][0] - pts[i][0]) * remain;
          curY = pts[i][1] + (pts[i + 1][1] - pts[i][1]) * remain;
          drawn.push([curX, curY]);
          break;
        }
      }
      return { x: curX, y: curY, drawn };
    }

    function resize() {
      const rect = hero.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      replayChoreography();
    }

    function updatePointer(clientX, clientY) {
      const rect = hero.getBoundingClientRect();
      mouse.x = clientX - rect.left;
      mouse.y = clientY - rect.top;
      mouse.active =
        mouse.x >= 0 && mouse.x <= width && mouse.y >= 0 && mouse.y <= height;
    }

    window.addEventListener("mousemove", (e) => updatePointer(e.clientX, e.clientY), {
      passive: true,
    });
    hero.addEventListener("mouseleave", () => {
      mouse.active = false;
    });
    window.addEventListener(
      "touchmove",
      (e) => {
        if (e.touches && e.touches[0]) {
          updatePointer(e.touches[0].clientX, e.touches[0].clientY);
        }
      },
      { passive: true }
    );
    window.addEventListener("touchend", () => {
      mouse.active = false;
    });

    if (replayBtn) {
      replayBtn.addEventListener("click", replayChoreography);
    }

    if (modeBtn && heroImg) {
      modeBtn.addEventListener("click", () => {
        photoMode = !photoMode;
        heroImg.classList.toggle("opacity-25", !photoMode);
        heroImg.classList.toggle("opacity-100", photoMode);
        modeBtn.textContent = photoMode ? "400 Cursors" : "Studio Photo";
      });
    }

    function animate(now) {
      const elapsed = (now - startTime) / 1000;
      ctx.clearRect(0, 0, width, height);

      if (statusText) {
        if (elapsed < 1.2) {
          statusText.textContent = "V2 • 24 Cursors Drawing Wireframes...";
        } else if (elapsed < 3.4) {
          statusText.textContent = "V2 • 400 Cursors Assembling Portrait...";
        } else {
          statusText.textContent = "V2 • 24 Wireframe + 400 Portrait Cursors";
        }
      }

      // 1) Draw 24 wireframe strokes & 24 active wireframe cursors
      for (let i = 0; i < wireframeAgents.length; i++) {
        const w = wireframeAgents[i];
        const rawT = (elapsed - w.delay) / w.duration;
        w.progress = Math.max(0, Math.min(1, rawT));
        const res = samplePolyline(w.pts, w.progress);

        // Draw progressive wireframe stroke
        if (res.drawn.length >= 2) {
          ctx.beginPath();
          ctx.moveTo(res.drawn[0][0], res.drawn[0][1]);
          for (let j = 1; j < res.drawn.length; j++) {
            ctx.lineTo(res.drawn[j][0], res.drawn[j][1]);
          }
          ctx.strokeStyle = w.color;
          ctx.lineWidth = 1.15;
          ctx.stroke();

          // Small corner anchor square
          ctx.fillStyle = w.isLime ? "rgba(204,255,0,0.65)" : "rgba(255,255,255,0.4)";
          ctx.fillRect(res.drawn[0][0] - 2, res.drawn[0][1] - 2, 4, 4);
        }

        // Subtle idle drift once wireframe finishes drawing
        const idleX = w.progress >= 1 ? Math.sin(elapsed * 1.4 + i) * 6 : 0;
        const idleY = w.progress >= 1 ? Math.cos(elapsed * 1.1 + i) * 6 : 0;
        const cxPos = res.x + idleX;
        const cyPos = res.y + idleY;

        drawCursorArrow(
          cxPos,
          cyPos,
          -0.35,
          0.95,
          w.isLime ? "#ccff00" : "#ffffff",
          "#050505"
        );

        if (w.tag && width >= 768) {
          ctx.font = "600 9px Inter, sans-serif";
          const padX = 6;
          const tw = ctx.measureText(w.tag).width + padX * 2;
          ctx.fillStyle = w.isLime ? "rgba(204,255,0,0.9)" : "rgba(255,255,255,0.14)";
          ctx.beginPath();
          ctx.roundRect(cxPos + 11, cyPos + 10, tw, 15, 6);
          ctx.fill();
          ctx.fillStyle = w.isLime ? "#000000" : "#e5e7eb";
          ctx.fillText(w.tag, cxPos + 11 + padX, cyPos + 20.5);
        }
      }

      // Subtle mouse spotlight aura
      if (mouse.active) {
        const aura = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 170);
        aura.addColorStop(0, "rgba(204, 255, 0, 0.09)");
        aura.addColorStop(0.55, "rgba(255, 255, 255, 0.025)");
        aura.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 170, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2) Animate 400 cursors assembling into Prabhanjan's portrait
      for (let i = 0; i < portraitCursors.length; i++) {
        const c = portraitCursors[i];
        c.px = c.x;
        c.py = c.y;

        const activeTime = elapsed - c.delay;
        let goalX = c.sx;
        let goalY = c.sy;

        if (activeTime > 0) {
          const breatheX = Math.sin(elapsed * 1.6 + c.phase) * 1.1;
          const breatheY = Math.cos(elapsed * 1.4 + c.phase) * 1.1;
          goalX = c.tx + breatheX;
          goalY = c.ty + breatheY;
        }

        // Spring toward target portrait coordinate
        const stiffness = activeTime > 0 ? 0.075 : 0.015;
        c.vx += (goalX - c.x) * stiffness;
        c.vy += (goalY - c.y) * stiffness;

        // Interactive mouse gathering / magnetic swirl around pointer
        let nearMouse = false;
        if (mouse.active) {
          const dx = mouse.x - c.x;
          const dy = mouse.y - c.y;
          const dist = Math.hypot(dx, dy);
          if (dist < mouse.radius && dist > 1) {
            nearMouse = true;
            const force = (1 - dist / mouse.radius) * 2.3;
            const ang = Math.atan2(dy, dx);
            // Gently pull & swirl nearby cursors toward cursor halo
            c.vx += Math.cos(ang) * force * 0.9 - Math.sin(ang) * force * 0.7;
            c.vy += Math.sin(ang) * force * 0.9 + Math.cos(ang) * force * 0.7;
          }
        }

        c.vx *= 0.8;
        c.vy *= 0.8;
        c.x += c.vx;
        c.y += c.vy;

        const speed = Math.hypot(c.vx, c.vy);
        if (speed > 1.8) {
          ctx.strokeStyle = c.isLime
            ? "rgba(204, 255, 0, 0.35)"
            : "rgba(255, 255, 255, 0.22)";
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(c.px, c.py);
          ctx.lineTo(c.x, c.y);
          ctx.stroke();
        }

        // Rotate cursor along motion while flying, settle cleanly once docked
        const angle = speed > 0.75 ? Math.atan2(c.vy, c.vx) - Math.PI * 0.65 : -0.45;
        const alpha = Math.min(1, 0.45 + c.lum * 0.55 + (nearMouse ? 0.25 : 0));
        const fill = c.isLime
          ? `rgba(204, 255, 0, ${alpha})`
          : `rgba(244, 244, 245, ${alpha})`;

        drawCursorArrow(c.x, c.y, angle, c.scale, fill, "rgba(0,0,0,0.45)");
      }

      requestAnimationFrame(animate);
    }

    resize();
    window.addEventListener("resize", resize);
    requestAnimationFrame(animate);
  }

  // Fable-style mouse spotlight coordinates on cards
  function initSpotlightCards() {
    document.querySelectorAll(".spotlight-card").forEach((card) => {
      card.addEventListener(
        "mousemove",
        (e) => {
          const rect = card.getBoundingClientRect();
          card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
          card.style.setProperty("--my", `${e.clientY - rect.top}px`);
        },
        { passive: true }
      );
    });
  }

  // Build scrubbable Intro paragraph words
  function renderIntroParagraph() {
    const container = document.getElementById("intro-paragraph");
    if (!container) return;

    container.innerHTML = INTRO_WORDS.map(
      (item) =>
        `<span class="word inline-block ${item.className || ""}">${item.text}</span>`
    ).join(" ");
  }

  // Build 4-row infinite marquee
  async function initMarquee() {
    let skillNames = FALLBACK_SKILLS;
    try {
      const res = await fetch("./skills.json");
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          const merged = new Set([...FALLBACK_SKILLS, ...data.map((s) => s.name)]);
          skillNames = Array.from(merged);
        }
      }
    } catch (_) {
      // Fall back silently when opened via file://
    }

    const chunk = Math.ceil(skillNames.length / 4);
    const rows = [
      { id: "marquee-row-1", items: skillNames.slice(0, chunk), reverse: false },
      { id: "marquee-row-2", items: skillNames.slice(chunk, chunk * 2), reverse: true },
      { id: "marquee-row-3", items: skillNames.slice(chunk * 2, chunk * 3), reverse: false },
      { id: "marquee-row-4", items: skillNames.slice(chunk * 3), reverse: true },
    ];

    rows.forEach(({ id, items, reverse }) => {
      const el = document.getElementById(id);
      if (!el || items.length === 0) return;
      const repeated = [...items, ...items, ...items, ...items];
      el.className = `flex w-max ${reverse ? "animate-marquee-reverse" : "animate-marquee"}`;
      el.innerHTML = repeated
        .map(
          (name) => `
          <div class="flex items-center">
            <span class="text-gray-400 font-medium tracking-widest px-4 md:px-8 text-sm md:text-lg uppercase">${name}</span>
            <span class="text-[#ccff00]/60 font-bold px-2 md:px-4">&bull;</span>
          </div>`
        )
        .join("");
    });
  }

  // Hero preloader scramble (PRABHANJAN -> PORTFOLIO) + GSAP entrance
  function initHeroPreloader() {
    const titleEl = document.getElementById("hero-title");
    const textWrap = document.getElementById("hero-text-wrap");
    const roleEl = document.getElementById("hero-role");
    const ctaEl = document.getElementById("hero-cta");
    const imgWrap = document.getElementById("hero-image-wrap");
    const heroImg = document.getElementById("hero-portrait-img");
    const navbar = document.getElementById("navbar");

    if (!titleEl || typeof gsap === "undefined") {
      document.body.style.overflow = "auto";
      if (navbar) navbar.classList.remove("-translate-y-full", "opacity-0");
      return;
    }

    window.scrollTo(0, 0);
    document.body.style.overflow = "hidden";

    const fromWord = "PRABHANJAN";
    const toWord = "PORTFOLIO";

    const imageReady = new Promise((resolve) => {
      if (!heroImg || heroImg.complete) {
        resolve();
      } else {
        heroImg.addEventListener("load", resolve, { once: true });
        heroImg.addEventListener("error", resolve, { once: true });
      }
    });

    const minDelay = new Promise((resolve) => setTimeout(resolve, 600));

    Promise.all([imageReady, minDelay]).then(() => {
      let step = 0;
      const interval = setInterval(() => {
        const revealed = Math.floor(step);
        titleEl.textContent = toWord
          .split("")
          .map((ch, idx) => (idx < revealed ? ch : idx < fromWord.length ? fromWord[idx] : ""))
          .join("");

        if (step >= toWord.length) {
          clearInterval(interval);
          titleEl.textContent = toWord;

          const tl = gsap.timeline({
            onComplete: () => {
              document.body.style.overflow = "auto";
              if (navbar) {
                navbar.classList.remove("-translate-y-full", "opacity-0");
                navbar.classList.add("translate-y-0", "opacity-100");
              }
            },
          });

          const isMobile = window.innerWidth < 768;
          tl.to(
            textWrap,
            {
              top: isMobile ? "22%" : "30%",
              duration: 1.2,
              ease: "power3.inOut",
            },
            "+=0.05"
          )
            .fromTo(
              [roleEl, ctaEl],
              { y: 30, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.95, stagger: 0.15, ease: "power3.out" },
              "-=0.75"
            )
            .fromTo(
              imgWrap,
              { y: "80vh", opacity: 0 },
              { y: 0, opacity: 1, duration: 1.2, ease: "power3.out" },
              "-=0.95"
            );
        }
        step += 1 / 2;
      }, 42);
    });
  }

  // GSAP ScrollTrigger animations
  function initScrollAnimations() {
    if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    document.querySelectorAll(".gsap-reveal-up").forEach((el) => {
      gsap.fromTo(
        el,
        { y: 70, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.95,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });

    const serviceHeading = document.getElementById("service-heading");
    if (serviceHeading) {
      gsap.fromTo(
        serviceHeading,
        { y: -50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.0,
          ease: "power3.out",
          scrollTrigger: {
            trigger: serviceHeading,
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }

    const introPara = document.getElementById("intro-paragraph");
    if (introPara) {
      const words = introPara.querySelectorAll(".word");
      gsap.fromTo(
        words,
        { color: "#52525b", opacity: 0.2 },
        {
          color: "#ffffff",
          opacity: 1,
          stagger: 0.08,
          scrollTrigger: {
            trigger: introPara,
            start: "top 85%",
            end: "bottom 55%",
            scrub: true,
          },
        }
      );
    }
  }

  // Navbar auto-hide on scroll down + mobile full-screen overlay
  function initNavigation() {
    const navbar = document.getElementById("navbar");
    const mobileToggle = document.getElementById("mobile-menu-btn");
    const mobileMenu = document.getElementById("mobile-menu");
    const openIcon = document.getElementById("menu-icon-open");
    const closeIcon = document.getElementById("menu-icon-close");
    let lastScrollY = window.scrollY;
    let menuOpen = false;

    function setMenuOpen(next) {
      menuOpen = next;
      if (!mobileMenu) return;
      mobileMenu.classList.toggle("opacity-100", next);
      mobileMenu.classList.toggle("visible", next);
      mobileMenu.classList.toggle("opacity-0", !next);
      mobileMenu.classList.toggle("invisible", !next);
      if (openIcon) openIcon.classList.toggle("hidden", next);
      if (closeIcon) closeIcon.classList.toggle("hidden", !next);
      document.body.style.overflow = next ? "hidden" : "auto";
    }

    if (mobileToggle) {
      mobileToggle.addEventListener("click", () => setMenuOpen(!menuOpen));
    }

    document.querySelectorAll("#mobile-menu a").forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    window.addEventListener(
      "scroll",
      () => {
        if (!navbar || menuOpen) return;
        const currentY = window.scrollY;
        if (currentY > lastScrollY && currentY > 60) {
          navbar.classList.add("-translate-y-full", "opacity-0");
          navbar.classList.remove("translate-y-0", "opacity-100");
        } else {
          navbar.classList.remove("-translate-y-full", "opacity-0");
          navbar.classList.add("translate-y-0", "opacity-100");
        }
        lastScrollY = currentY;
      },
      { passive: true }
    );
  }

  // Interactive Services Accordion
  function initAccordion() {
    const items = document.querySelectorAll(".service-item");
    items.forEach((item) => {
      item.addEventListener("click", (e) => {
        if (e.target.closest("a")) return;
        const wasOpen = item.classList.contains("is-open");
        items.forEach((other) => other.classList.remove("is-open"));
        if (!wasOpen) item.classList.add("is-open");
      });
    });
  }

  // GitHub repo category filtering
  function initProjectFilters() {
    const buttons = document.querySelectorAll(".filter-btn");
    const cards = document.querySelectorAll(".repo-card");
    if (!buttons.length || !cards.length) return;

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-filter") || "all";
        buttons.forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");

        cards.forEach((card) => {
          const cat = card.getAttribute("data-category") || "all";
          const show = filter === "all" || cat === filter;
          card.classList.toggle("hidden", !show);
        });
      });
    });
  }

  // Contact form AJAX submission via FormSubmit
  function initContactForm() {
    const form = document.getElementById("contact-form");
    const statusBox = document.getElementById("form-status");
    const submitBtn = document.getElementById("contact-submit-btn");
    const submitLabel = document.getElementById("contact-submit-label");
    if (!form || !statusBox || !submitBtn || !submitLabel) return;

    function showStatus(text, isSuccess) {
      statusBox.textContent = text;
      statusBox.className = `text-sm px-4 py-3 rounded-lg border ${
        isSuccess
          ? "bg-green-500/10 border-green-500/50 text-green-400"
          : "bg-red-500/10 border-red-500/50 text-red-400"
      }`;
      statusBox.classList.remove("hidden");
    }

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const formData = new FormData(form);
      const name = String(formData.get("name") || "").trim();
      const email = String(formData.get("email") || "").trim();
      const message = String(formData.get("message") || "").trim();

      if (!name || !email || !message) {
        showStatus("Please fill in all required fields.", false);
        return;
      }

      submitBtn.disabled = true;
      submitLabel.textContent = "Sending...";
      statusBox.classList.add("hidden");

      try {
        const res = await fetch("https://formsubmit.co/ajax/prabhanjanreddy08@gmail.com", {
          method: "POST",
          body: formData,
          headers: { Accept: "application/json" },
        });
        if (res.ok) {
          showStatus("Message sent successfully! I'll get back to you soon.", true);
          form.reset();
        } else {
          showStatus("Oops! There was a problem submitting your form.", false);
        }
      } catch (err) {
        showStatus("Failed to send message: " + err.message, false);
      } finally {
        submitBtn.disabled = false;
        submitLabel.textContent = "Send Message";
      }
    });
  }

  // Visibility title swap & dynamic copyright year
  function initMisc() {
    const yearEl = document.getElementById("footer-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    document.addEventListener("visibilitychange", () => {
      document.title =
        document.visibilityState === "visible"
          ? "Prabhanjan | Portfolio"
          : "Come Back To Portfolio";
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderIntroParagraph();
    initMarquee();
    initNavigation();
    initAccordion();
    initProjectFilters();
    initSpotlightCards();
    initContactForm();
    initMisc();
    initV2CursorStage();
    initScrollAnimations();
    initHeroPreloader();
  });
})();
