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

  // DreamGroup-style interactive stipple particle field:
  // Particles drift gently across the hero and gather/swirl smoothly toward the mouse cursor.
  function initGatheringParticles() {
    const canvas = document.getElementById("particle-canvas");
    const hero = document.getElementById("home");
    if (!canvas || !hero) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let particles = [];

    const mouse = {
      x: 0,
      y: 0,
      active: false,
      radius: 280,
    };

    function createParticles() {
      const count = width < 768 ? 190 : 380;
      particles = [];
      for (let i = 0; i < count; i++) {
        const hx = Math.random() * width;
        const hy = Math.random() * height;
        const isAccent = Math.random() < 0.14;
        particles.push({
          hx,
          hy,
          x: hx,
          y: hy,
          px: hx,
          py: hy,
          vx: 0,
          vy: 0,
          size: Math.random() * 1.6 + 0.65,
          alpha: Math.random() * 0.55 + 0.2,
          color: isAccent ? "204, 255, 0" : "235, 240, 255",
          driftAngle: Math.random() * Math.PI * 2,
          driftSpeed: Math.random() * 0.008 + 0.003,
          orbitDir: Math.random() < 0.5 ? 1 : -1,
          clusterRadius: 18 + Math.random() * 95,
        });
      }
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
      createParticles();
    }

    function updatePointer(clientX, clientY) {
      const rect = hero.getBoundingClientRect();
      mouse.x = clientX - rect.left;
      mouse.y = clientY - rect.top;
      mouse.active =
        mouse.x >= 0 && mouse.x <= width && mouse.y >= 0 && mouse.y <= height;

      // Update CSS glow position for Fable-style mouse reveal
      hero.style.setProperty("--mx", `${mouse.x}px`);
      hero.style.setProperty("--my", `${mouse.y}px`);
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

    function animate() {
      ctx.clearRect(0, 0, width, height);

      // Subtle mouse spotlight aura
      if (mouse.active) {
        const aura = ctx.createRadialGradient(
          mouse.x,
          mouse.y,
          0,
          mouse.x,
          mouse.y,
          190
        );
        aura.addColorStop(0, "rgba(204, 255, 0, 0.08)");
        aura.addColorStop(0.5, "rgba(255, 255, 255, 0.03)");
        aura.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 190, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.px = p.x;
        p.py = p.y;

        // Gentle organic drift around home anchor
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

            // Target a tight swirling cluster ring near the cursor
            const desiredX =
              mouse.x - Math.cos(angle + p.orbitDir * 0.35) * p.clusterRadius * 0.45;
            const desiredY =
              mouse.y - Math.sin(angle + p.orbitDir * 0.35) * p.clusterRadius * 0.45;

            p.vx += (desiredX - p.x) * (0.045 + strength * 0.055);
            p.vy += (desiredY - p.y) * (0.045 + strength * 0.055);

            // Subtle swirl tangential velocity
            p.vx += -Math.sin(angle) * p.orbitDir * strength * 0.95;
            p.vy += Math.cos(angle) * p.orbitDir * strength * 0.95;
          }
        }

        if (!gathered) {
          // Spring smoothly back to ambient field
          p.vx += (targetHomeX - p.x) * 0.025;
          p.vy += (targetHomeY - p.y) * 0.025;
        }

        p.vx *= 0.84;
        p.vy *= 0.84;
        p.x += p.vx;
        p.y += p.vy;

        const speed = Math.hypot(p.vx, p.vy);
        const alpha = Math.min(1, p.alpha + (gathered ? 0.38 : 0) + speed * 0.04);

        // Velocity streak trail when gathering rapidly (DreamGroup stipple feel)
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
    initGatheringParticles();
    initScrollAnimations();
    initHeroPreloader();
  });
})();
