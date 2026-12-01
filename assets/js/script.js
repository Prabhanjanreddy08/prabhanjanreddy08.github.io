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

  // Background Hero Canvas (behind portrait at z-[5]):
  // 1) 24 outer wireframe-drawing cursors stay on the side panels/frame (never over the portrait).
  // 2) DreamGroup-style stipple particles drift in the background and gather toward the mouse.
  function initV2CursorStage() {
    const canvas = document.getElementById("particle-canvas");
    const hero = document.getElementById("home");
    if (!canvas || !hero) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let wireframeAgents = [];
    let particles = [];
    let startTime = performance.now();

    const mouse = {
      x: 0,
      y: 0,
      active: false,
      radius: 260,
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

    // Build 24 wireframe paths strictly on the outer margins/panels away from the center portrait
    function buildWireframes() {
      const cx = width * 0.5;
      const portraitHalf = Math.min(width * 0.28, 225);
      const leftEnd = Math.max(80, cx - portraitHalf - 28);
      const rightStart = Math.min(width - 80, cx + portraitHalf + 28);
      const leftW = Math.max(60, leftEnd - width * 0.04);
      const rightW = Math.max(60, width * 0.96 - rightStart);

      const defs = [
        // 1-8: Left outer wireframe cards & chart lines
        { pts: [[width * 0.04, height * 0.34], [width * 0.04 + leftW * 0.85, height * 0.34], [width * 0.04 + leftW * 0.85, height * 0.54], [width * 0.04, height * 0.54], [width * 0.04, height * 0.34]], color: "rgba(255,255,255,0.14)", tag: "ui_01" },
        { pts: [[width * 0.06, height * 0.4], [width * 0.06 + leftW * 0.65, height * 0.4]], color: "rgba(204,255,0,0.28)" },
        { pts: [[width * 0.06, height * 0.5], [width * 0.06 + leftW * 0.2, height * 0.44], [width * 0.06 + leftW * 0.42, height * 0.48], [width * 0.06 + leftW * 0.66, height * 0.41]], color: "rgba(204,255,0,0.38)", tag: "data_03" },
        { pts: [[width * 0.04, height * 0.59], [width * 0.04 + leftW * 0.72, height * 0.59], [width * 0.04 + leftW * 0.72, height * 0.74], [width * 0.04, height * 0.74], [width * 0.04, height * 0.59]], color: "rgba(255,255,255,0.12)" },
        { pts: [[width * 0.06, height * 0.64], [width * 0.06 + leftW * 0.5, height * 0.64]], color: "rgba(255,255,255,0.16)" },
        { pts: [[width * 0.06, height * 0.69], [width * 0.06 + leftW * 0.38, height * 0.69]], color: "rgba(204,255,0,0.24)", tag: "ml_06" },
        { pts: [[width * 0.04, height * 0.2], [width * 0.04 + leftW * 0.6, height * 0.2]], color: "rgba(255,255,255,0.1)" },
        { pts: [[width * 0.04, height * 0.25], [width * 0.04 + leftW * 0.45, height * 0.25]], color: "rgba(204,255,0,0.22)" },
        // 9-16: Right outer wireframe cards & pipeline nodes
        { pts: [[rightStart, height * 0.34], [rightStart + rightW * 0.85, height * 0.34], [rightStart + rightW * 0.85, height * 0.54], [rightStart, height * 0.54], [rightStart, height * 0.34]], color: "rgba(255,255,255,0.14)" },
        { pts: [[rightStart + 14, height * 0.41], [rightStart + rightW * 0.42, height * 0.41], [rightStart + rightW * 0.42, height * 0.49], [rightStart + rightW * 0.72, height * 0.49]], color: "rgba(204,255,0,0.34)", tag: "rag_10" },
        { pts: [[rightStart + 14, height * 0.48], [rightStart + rightW * 0.72, height * 0.39]], color: "rgba(255,255,255,0.14)" },
        { pts: [[rightStart, height * 0.59], [rightStart + rightW * 0.78, height * 0.59], [rightStart + rightW * 0.78, height * 0.74], [rightStart, height * 0.74], [rightStart, height * 0.59]], color: "rgba(255,255,255,0.12)", tag: "viz_12" },
        { pts: [[rightStart + 16, height * 0.7], [rightStart + 16, height * 0.64]], color: "rgba(204,255,0,0.36)" },
        { pts: [[rightStart + 34, height * 0.7], [rightStart + 34, height * 0.62]], color: "rgba(204,255,0,0.36)" },
        { pts: [[rightStart + 52, height * 0.7], [rightStart + 52, height * 0.65]], color: "rgba(204,255,0,0.36)" },
        { pts: [[rightStart, height * 0.22], [rightStart + rightW * 0.65, height * 0.22]], color: "rgba(255,255,255,0.12)" },
        // 17-24: Outer corner registration brackets & top/side guides
        { pts: [[width * 0.03, height * 0.18], [width * 0.03, height * 0.1], [width * 0.09, height * 0.1]], color: "rgba(204,255,0,0.3)" },
        { pts: [[width * 0.97, height * 0.18], [width * 0.97, height * 0.1], [width * 0.91, height * 0.1]], color: "rgba(204,255,0,0.3)" },
        { pts: [[width * 0.03, height * 0.8], [width * 0.03, height * 0.88], [width * 0.09, height * 0.88]], color: "rgba(255,255,255,0.16)" },
        { pts: [[width * 0.97, height * 0.8], [width * 0.97, height * 0.88], [width * 0.91, height * 0.88]], color: "rgba(255,255,255,0.16)", tag: "ai_20" },
        { pts: [[width * 0.05, height * 0.14], [width * 0.25, height * 0.14]], color: "rgba(255,255,255,0.1)" },
        { pts: [[width * 0.75, height * 0.14], [width * 0.95, height * 0.14]], color: "rgba(255,255,255,0.1)" },
        { pts: [[width * 0.02, height * 0.3], [width * 0.02, height * 0.7]], color: "rgba(204,255,0,0.18)" },
        { pts: [[width * 0.98, height * 0.3], [width * 0.98, height * 0.7]], color: "rgba(204,255,0,0.18)" },
      ];

      wireframeAgents = defs.map((d, idx) => ({
        pts: d.pts,
        color: d.color,
        tag: d.tag || "",
        isLime: idx % 2 === 0,
        delay: (idx % 6) * 0.14,
        duration: 1.45 + (idx % 5) * 0.18,
        progress: 0,
      }));
    }

    // Build DreamGroup-style stipple particles (never drawn over portrait because canvas is z-[5])
    function createParticles() {
      const count = width < 768 ? 190 : 360;
      particles = [];
      for (let i = 0; i < count; i++) {
        const hx = Math.random() * width;
        const hy = Math.random() * height;
        const isAccent = Math.random() < 0.15;
        particles.push({
          hx,
          hy,
          x: hx,
          y: hy,
          px: hx,
          py: hy,
          vx: 0,
          vy: 0,
          size: Math.random() * 1.55 + 0.65,
          alpha: Math.random() * 0.55 + 0.2,
          color: isAccent ? "204, 255, 0" : "235, 240, 255",
          driftAngle: Math.random() * Math.PI * 2,
          driftSpeed: Math.random() * 0.008 + 0.003,
          orbitDir: Math.random() < 0.5 ? 1 : -1,
          clusterRadius: 18 + Math.random() * 90,
        });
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
      startTime = performance.now();
      buildWireframes();
      createParticles();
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

    function animate(now) {
      const elapsed = (now - startTime) / 1000;
      ctx.clearRect(0, 0, width, height);

      // Subtle mouse spotlight aura
      if (mouse.active) {
        const aura = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 180);
        aura.addColorStop(0, "rgba(204, 255, 0, 0.08)");
        aura.addColorStop(0.55, "rgba(255, 255, 255, 0.025)");
        aura.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 180, 0, Math.PI * 2);
        ctx.fill();
      }

      // 1) DreamGroup-style background particles gathering toward mouse
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.px = p.x;
        p.py = p.y;

        p.driftAngle += p.driftSpeed;
        const targetHomeX = p.hx + Math.cos(p.driftAngle) * 14;
        const targetHomeY = p.hy + Math.sin(p.driftAngle * 0.9) * 14;

        let gathered = false;
        if (mouse.active) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist < mouse.radius) {
            gathered = true;
            const strength = 1 - dist / mouse.radius;
            const angle = Math.atan2(dy, dx);
            const desiredX =
              mouse.x - Math.cos(angle + p.orbitDir * 0.35) * p.clusterRadius * 0.45;
            const desiredY =
              mouse.y - Math.sin(angle + p.orbitDir * 0.35) * p.clusterRadius * 0.45;
            p.vx += (desiredX - p.x) * (0.045 + strength * 0.055);
            p.vy += (desiredY - p.y) * (0.045 + strength * 0.055);
            p.vx += -Math.sin(angle) * p.orbitDir * strength * 0.9;
            p.vy += Math.cos(angle) * p.orbitDir * strength * 0.9;
          }
        }

        if (!gathered) {
          p.vx += (targetHomeX - p.x) * 0.025;
          p.vy += (targetHomeY - p.y) * 0.025;
        }

        p.vx *= 0.84;
        p.vy *= 0.84;
        p.x += p.vx;
        p.y += p.vy;

        const speed = Math.hypot(p.vx, p.vy);
        const alpha = Math.min(1, p.alpha + (gathered ? 0.35 : 0) + speed * 0.04);

        if (speed > 1.2) {
          ctx.strokeStyle = `rgba(${p.color}, ${alpha * 0.55})`;
          ctx.lineWidth = p.size * 0.85;
          ctx.beginPath();
          ctx.moveTo(p.px, p.py);
          ctx.lineTo(p.x, p.y);
          ctx.stroke();
        }

        ctx.fillStyle = `rgba(${p.color}, ${alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2) 24 outer wireframe cursors (skipped on narrow mobile so side margins stay clean)
      if (width >= 768) {
        for (let i = 0; i < wireframeAgents.length; i++) {
          const w = wireframeAgents[i];
          const rawT = (elapsed - w.delay) / w.duration;
          w.progress = Math.max(0, Math.min(1, rawT));
          const res = samplePolyline(w.pts, w.progress);

          if (res.drawn.length >= 2) {
            ctx.beginPath();
            ctx.moveTo(res.drawn[0][0], res.drawn[0][1]);
            for (let j = 1; j < res.drawn.length; j++) {
              ctx.lineTo(res.drawn[j][0], res.drawn[j][1]);
            }
            ctx.strokeStyle = w.color;
            ctx.lineWidth = 1.1;
            ctx.stroke();
          }

          const idleX = w.progress >= 1 ? Math.sin(elapsed * 1.3 + i) * 5 : 0;
          const idleY = w.progress >= 1 ? Math.cos(elapsed * 1.1 + i) * 5 : 0;
          const cxPos = res.x + idleX;
          const cyPos = res.y + idleY;

          drawCursorArrow(
            cxPos,
            cyPos,
            -0.35,
            0.9,
            w.isLime ? "#ccff00" : "#ffffff",
            "#050505"
          );

          if (w.tag) {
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
