// Portfolio interactions, GSAP animations, marquee skills, accordion, and contact form
(function () {
  const FALLBACK_SKILLS = [
    "DataAnalytics",
    "Python",
    "MySQL",
    "SQL-DBMS",
    "Machine learning",
    "Numpy",
    "Pandas",
    "TensorFlow",
    "Scikit-Learn",
    "postman",
    "PowerBi",
    "Tableau",
    "MS-365",
    "Git VCS",
    "GitHub",
    "HTML5",
    "CSS3",
    "Java",
  ];

  const INTRO_WORDS = [
    { text: "Hey," },
    { text: "I'm" },
    {
      text: "Prabhanjan.",
      className:
        "font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400",
    },
    { text: "An" },
    { text: "aspiring" },
    { text: "Data" },
    { text: "Analyst," },
    { text: "Data" },
    { text: "Scientist," },
    { text: "and" },
    { text: "Data" },
    { text: "Engineer" },
    { text: "who" },
    { text: "loves" },
    { text: "working" },
    { text: "with" },
    { text: "complex" },
    { text: "datasets" },
    { text: "to" },
    { text: "uncover" },
    { text: "hidden" },
    { text: "patterns" },
    { text: "and" },
    { text: "build" },
    { text: "data-driven" },
    { text: "solutions" },
    { text: "using" },
    { text: "Python,", className: "text-white font-medium" },
    { text: "SQL,", className: "text-white font-medium" },
    { text: "Power BI,", className: "text-white font-medium" },
    { text: "and" },
    { text: "Machine" },
    { text: "Learning.", className: "text-white font-medium" },
    { text: "Skilled" },
    { text: "in" },
    { text: "TensorFlow,", className: "text-white font-medium" },
    { text: "Scikit-Learn,", className: "text-white font-medium" },
    { text: "Pandas,", className: "text-white font-medium" },
    { text: "and" },
    { text: "Tableau,", className: "text-white font-medium" },
    { text: "I" },
    { text: "turn" },
    { text: "raw" },
    { text: "data" },
    { text: "into" },
    { text: "actionable" },
    { text: "insights" },
    { text: "and" },
    { text: "scalable" },
    { text: "analytics" },
    { text: "products." },
  ];

  // Build scrubbable Intro paragraph words
  function renderIntroParagraph() {
    const container = document.getElementById("intro-paragraph");
    if (!container) return;

    container.innerHTML = INTRO_WORDS.map(
      (item) =>
        `<span class="word inline-block ${item.className || ""}">${item.text}</span>`
    ).join(" ");
  }

  // Build 4-row infinite marquee from skills.json (with fallback for file:// viewing)
  async function initMarquee() {
    let skillNames = FALLBACK_SKILLS;
    try {
      const res = await fetch("./skills.json");
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          skillNames = data.map((s) => s.name);
        }
      }
    } catch (_) {
      // Fall back silently when served from file:// without HTTP
    }

    const row1 = skillNames.slice(0, 5);
    const row2 = skillNames.slice(5, 9);
    const row3 = skillNames.slice(9, 13);
    const row4 = skillNames.slice(13);

    const rows = [
      { id: "marquee-row-1", items: row1.length ? row1 : FALLBACK_SKILLS.slice(0, 5), reverse: false },
      { id: "marquee-row-2", items: row2.length ? row2 : FALLBACK_SKILLS.slice(5, 9), reverse: true },
      { id: "marquee-row-3", items: row3.length ? row3 : FALLBACK_SKILLS.slice(9, 13), reverse: false },
      { id: "marquee-row-4", items: row4.length ? row4 : FALLBACK_SKILLS.slice(13), reverse: true },
    ];

    rows.forEach(({ id, items, reverse }) => {
      const el = document.getElementById(id);
      if (!el) return;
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

    const minDelay = new Promise((resolve) => setTimeout(resolve, 650));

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
              top: isMobile ? "20%" : "36%",
              duration: 1.25,
              ease: "power3.inOut",
            },
            "+=0.1"
          )
            .fromTo(
              [roleEl, ctaEl],
              { y: 40, opacity: 0 },
              { y: 0, opacity: 1, duration: 1.0, stagger: 0.18, ease: "power3.out" },
              "-=0.8"
            )
            .fromTo(
              imgWrap,
              { y: "85vh", opacity: 0 },
              { y: 0, opacity: 1, duration: 1.25, ease: "power3.out" },
              "-=1.0"
            );
        }
        step += 1 / 2;
      }, 45);
    });
  }

  // GSAP ScrollTrigger animations for headings and scrubbed intro bio
  function initScrollAnimations() {
    if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    document.querySelectorAll(".gsap-reveal-up").forEach((el) => {
      gsap.fromTo(
        el,
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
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
        { y: -60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.1,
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
    initContactForm();
    initMisc();
    initScrollAnimations();
    initHeroPreloader();
  });
})();
