/* ==========================================================================
   Phil Pukropski — Interactive Motion, Auto DE/EN i18n & Utility Layer
   - Automatic browser language detection (DE / EN) + persistent switcher
   - Fast curtain preloader (session-aware)
   - 60 FPS 3D-projected geodesic sculpture canvas (auto-pauses off-screen)
   - Scroll-reactive smooth marquee (zero scroll-jacking!)
   - Magnetic buttons with inner-label parallax
   - Clean inline capability accordion
   - Live Munich clock, 1-click email copy & clean legal modals
   ========================================================================== */

(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isFinePointer = window.matchMedia("(pointer: fine)").matches;

  /* ------------------------------------------------------------------------
     0. Bilingual i18n Engine (Auto-detect browser language + DE/EN Toggle)
     ------------------------------------------------------------------------ */
  const I18N = {
    en: {
      page_title: "Phil Pukropski · AI Workflows, Voice Agents & Web Engineering",
      nav_label: "Navigation",
      nav_home: "Home",
      nav_work: "Work",
      nav_about: "About",
      nav_contact: "Contact",
      nav_menu: "Menu",
      drawer_direct: "Direct",
      link_email: "Email",
      link_imprint: "Imprint",
      link_privacy: "Privacy",
      hero_loc: "Based in Munich",
      hero_title: "AI Workflows, Voice Agents & Web Engineering",
      hero_sub: "Pragmatic AI applications and high-speed digital systems, built in Munich.",
      intro_headline:
        "I engineer intelligent AI workflows, voice agents, custom software, and fast web experiences for teams that refuse to stand still.",
      intro_copy:
        "Combining computer science fundamentals, clean product design, and reliable automation to build systems that save real time and run without bloat.",
      intro_cta: "About me",
      work_kicker: "What I build · 04 Focus Areas",
      work_hint: "Select any row for details",
      cap1_title: "AI Workflows, Voice Agents & AI Products",
      cap1_tag: "Agents & Automation",
      cap1_desc:
        "Practical AI systems that actually hold up in daily operations: intelligent voice agents and automated phone receptionists, inbox and ticket triage, internal knowledge assistants, and deterministic plus LLM workflows tailored to your stack.",
      cap1_tag2: "AI Applications",
      cap1_tag3: "Local LLMs / EU Cloud",
      cap1_tag4: "GDPR-Ready",
      cap1_cta: "Discuss a use case →",
      cap2_title: "Web Experiences & Interfaces",
      cap2_tag: "Design & Code",
      cap2_desc:
        "Sharp, ultra-fast websites and interactive web interfaces without template bloat. Bespoke typography, fluid 60 FPS interactions, and responsive layouts engineered to build immediate trust.",
      cap2_cta: "Talk about your site →",
      cap3_title: "Document & Data Pipelines",
      cap3_desc:
        "Structured extraction from PDFs, scans, e-invoices (ZUGFeRD / XRechnung), and email attachments, paired with mathematical validation, clean human-in-the-loop review masks, and direct XML or JSON export.",
      cap3_tag4: "Validation",
      cap3_cta: "Map out a pipeline →",
      cap4_title: "Custom Software & APIs",
      cap4_tag: "Full-Stack & Prototypes",
      cap4_desc:
        "From rapid, demonstrable working prototypes to lean internal tools and API integrations connecting your existing systems. Pragmatically scoped, cleanly documented, and built for everyday reliability.",
      cap4_tag4: "Automated Tests",
      cap4_cta: "Share an idea →",
      profile_kicker: "Profile & Background",
      profile_loc: "Munich, Germany",
      profile_heading: "Hey, I'm Phil.",
      profile_bio1:
        "I am a dual Computer Science student based in Munich, building practical AI workflows, voice agents, custom software, and modern web systems alongside university and enterprise IT practice. I care about systems that remove real operational friction while feeling effortless to use.",
      profile_bio2:
        "Away from the screen, you will find me snowboarding in the Alps, training in the gym, or exploring new places.",
      p1_title: "Understand first, code second.",
      p1_desc: "A sharp 15-minute discovery prevents weeks of wasted engineering.",
      p2_title: "Privacy by architecture.",
      p2_desc: "Local or EU-hosted processing, strictly separated from sensitive client portals.",
      p3_title: "Tangible fast.",
      p3_desc: "A working interactive prototype beats forty slides of theory every time.",
      t1_period: "Current",
      t1_role: "AI Systems, Automation & Web Engineering",
      t1_org: "Independent Projects · Munich",
      t1_desc:
        "Architecture and development of AI workflows, voice agents, web experiences, and custom software applications, from rapid prototypes to production-ready tools.",
      t2_period: "Since 2025",
      t2_role: "Dual B.Sc. in Computer Science",
      t2_org: "Munich University of Applied Sciences & Automotive Enterprise Practice",
      t2_desc:
        "Combining solid computer science fundamentals (software engineering, networks, algorithms) with hands-on enterprise practice in modern IT and AI-assisted workflows.",
      t3_role: "Tools I build with daily",
      t3_org: "Pragmatic over hype",
      t3_desc:
        "Python, FastAPI, JavaScript / TypeScript, HTML5 / CSS3, local open-source models (Ollama), Voice AI, Microsoft 365 / Azure EU, Git, automated testing, and API integrations.",
      footer_eyebrow: "Open for selected projects & conversations",
      footer_headline: "Let's work together.",
      copy_label: "Copy email",
      copy_hint: "1 click",
      copy_done: "Copied ✓",
      toast_copied: "Email copied: phil.pukropski@gmail.com",
      footer_circle: "Get in touch",
      footer_time_label: "Local time Munich",
      footer_links_label: "Links & Legal",
      mailto_subject: "Project%20Inquiry",
      preloader_words: ["Hello", "Servus", "Welcome"],
    },
    de: {
      page_title: "Phil Pukropski · KI-Workflows, Voice Agents & Web Engineering",
      nav_label: "Navigation",
      nav_home: "Start",
      nav_work: "Leistungen",
      nav_about: "Profil",
      nav_contact: "Kontakt",
      nav_menu: "Menü",
      drawer_direct: "Direkt",
      link_email: "E-Mail",
      link_imprint: "Impressum",
      link_privacy: "Datenschutz",
      hero_loc: "Standort München",
      hero_title: "KI-Workflows, Voice Agents & Web Engineering",
      hero_sub: "Pragmatische KI-Anwendungen und schnelle digitale Systeme, entwickelt in München.",
      intro_headline:
        "Ich entwickle intelligente KI-Workflows, Voice Agents, individuelle Software und schnelle Web-Auftritte für Teams, die vorangehen wollen.",
      intro_copy:
        "Die Verbindung aus fundierter Informatik, modernem Produktdesign und sauberer Automatisierung sorgt für Systeme, die spürbar Zeit sparen und ohne Ballast laufen.",
      intro_cta: "Über mich",
      work_kicker: "Was ich baue · 04 Schwerpunkte",
      work_hint: "Zeile anklicken für Details",
      cap1_title: "KI-Workflows, Voice Agents & KI-Anwendungen",
      cap1_tag: "Agents & Automation",
      cap1_desc:
        "Praxistaugliche KI-Systeme für den echten Arbeitsalltag: intelligente Voice Agents und automatisierte Telefonassistenten, E-Mail- und Ticket-Vorsortierung, interne Wissens-Assistenten sowie deterministische und LLM-gestützte Workflows passend zu Ihrer Infrastruktur.",
      cap1_tag2: "KI-Anwendungen",
      cap1_tag3: "Lokale LLMs / EU-Cloud",
      cap1_tag4: "DSGVO-konform",
      cap1_cta: "Anwendungsfall besprechen →",
      cap2_title: "Web-Auftritte & Interfaces",
      cap2_tag: "Design & Code",
      cap2_desc:
        "Klare, extrem schnelle Websites und interaktive Web-Oberflächen ohne Baukasten-Bloat. Maßgeschneiderte Typografie, flüssige 60-FPS-Interaktionen und saubere mobile Darstellung, die Vertrauen sofort sichtbar macht.",
      cap2_cta: "Website besprechen →",
      cap3_title: "Dokumenten- & Daten-Pipelines",
      cap3_desc:
        "Strukturierte Verarbeitung von PDFs, Scans, E-Rechnungen (ZUGFeRD / XRechnung) und E-Mail-Anhängen, kombiniert mit mathematischer Plausibilitätsprüfung, übersichtlicher Prüfmaske für den Menschen und direktem XML- oder JSON-Export.",
      cap3_tag4: "Validierung",
      cap3_cta: "Pipeline skizzieren →",
      cap4_title: "Individuelle Software & APIs",
      cap4_tag: "Full-Stack & Prototypen",
      cap4_desc:
        "Von schnellen, vorzeigbaren Funktionsprototypen bis zu schlanken internen Tools und API-Schnittstellen zwischen bestehenden Systemen. Pragmatisch geplant, transparent dokumentiert und auf direkte Nutzbarkeit optimiert.",
      cap4_tag4: "Automatisierte Tests",
      cap4_cta: "Idee austauschen →",
      profile_kicker: "Profil & Werdegang",
      profile_loc: "München, Deutschland",
      profile_heading: "Hey, ich bin Phil.",
      profile_bio1:
        "Ich studiere dual Informatik in München und entwickle neben Studium und Konzernpraxis praxisnahe KI-Workflows, Voice Agents, individuelle Software und moderne Web-Systeme. Mich reizt alles, was echte Reibung aus dem Alltag nimmt und sich dabei technisch wie gestalterisch sauber anfühlt.",
      profile_bio2:
        "Abseits vom Bildschirm bin ich in den Bergen beim Snowboarden, im Kraftsport oder unterwegs an neuen Orten.",
      p1_title: "Erst verstehen, dann coden.",
      p1_desc: "Ein kurzer Abgleich spart Wochen an der falschen Stelle.",
      p2_title: "Datenschutz als Basis.",
      p2_desc: "Lokal oder EU-gehostet, sauber getrennt von sensiblen Portalen.",
      p3_title: "Schnell sichtbar.",
      p3_desc: "Lieber früh ein echter Funktionsprototyp statt 40 Folien Theorie.",
      t1_period: "Aktuell",
      t1_role: "KI-Systeme, Automatisierung & Web-Entwicklung",
      t1_org: "Eigene Projekte · München",
      t1_desc:
        "Konzeption und Entwicklung von KI-Workflows, Voice Agents, Web-Auftritten und individuellen Software-Anwendungen, vom schnellen Prototyp bis zum produktiven Einsatz.",
      t2_period: "Seit 2025",
      t2_role: "Duales Studium Informatik (B.Sc.)",
      t2_org: "Hochschule München & Automotive-Konzernpraxis",
      t2_desc:
        "Verbindung aus theoretischem Informatik-Fundament (Software Engineering, Netzwerke, Algorithmen) und direkter Praxis in modernen IT- und KI-gestützten Unternehmensprojekten.",
      t3_role: "Werkzeuge im täglichen Einsatz",
      t3_org: "Pragmatisch statt Hype",
      t3_desc:
        "Python, FastAPI, JavaScript / TypeScript, HTML5 / CSS3, lokale Open-Source-Modelle (Ollama), Voice AI, Microsoft 365 / Azure EU, Git, automatisierte Tests und API-Integrationen.",
      footer_eyebrow: "Offen für ausgewählte Projekte & Austausch",
      footer_headline: "Lass uns zusammenarbeiten.",
      copy_label: "E-Mail kopieren",
      copy_hint: "1 Klick",
      copy_done: "Kopiert ✓",
      toast_copied: "E-Mail kopiert: phil.pukropski@gmail.com",
      footer_circle: "Nachricht senden",
      footer_time_label: "Ortszeit München",
      footer_links_label: "Links & Rechtliches",
      mailto_subject: "Projektanfrage%20%C3%BCber%20Website",
      preloader_words: ["Servus", "Hallo", "Hello"],
    },
  };

  function detectInitialLang() {
    const saved = localStorage.getItem("phil_site_lang");
    if (saved === "de" || saved === "en") return saved;
    const browserLangs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || "en"];
    const first = String(browserLangs[0] || "en").toLowerCase();
    return first.startsWith("de") ? "de" : "en";
  }

  let currentLang = detectInitialLang();

  function applyLanguage(lang, persist = false) {
    currentLang = lang === "de" ? "de" : "en";
    if (persist) localStorage.setItem("phil_site_lang", currentLang);
    const dict = I18N[currentLang];
    document.documentElement.lang = currentLang;
    document.title = dict.page_title;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    const footerCircleBtn = document.getElementById("footerCircleBtn");
    if (footerCircleBtn) {
      footerCircleBtn.href = `mailto:phil.pukropski@gmail.com?subject=${dict.mailto_subject}`;
    }

    document.querySelectorAll("[data-set-lang]").forEach((btn) => {
      const active = btn.getAttribute("data-set-lang") === currentLang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    updateMunichClock();
  }

  document.querySelectorAll("[data-set-lang]").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.getAttribute("data-set-lang"), true);
    });
  });

  /* ------------------------------------------------------------------------
     1. Fast Curtain Preloader (< 0.85s, skipped on revisit in same session)
     ------------------------------------------------------------------------ */
  const preloader = document.getElementById("preloader");
  const preloaderWord = document.getElementById("preloaderWord");

  if (preloader) {
    const alreadySeen = sessionStorage.getItem("phil_intro_seen") === "1";
    if (prefersReducedMotion || alreadySeen) {
      preloader.classList.add("is-done");
    } else {
      const words = I18N[currentLang].preloader_words;
      let idx = 0;
      preloaderWord.textContent = words[0];
      const step = setInterval(() => {
        idx++;
        if (idx < words.length) {
          preloaderWord.textContent = words[idx];
        } else {
          clearInterval(step);
          setTimeout(() => {
            preloader.classList.add("is-done");
            sessionStorage.setItem("phil_intro_seen", "1");
          }, 180);
        }
      }, 210);
    }
  }

  /* ------------------------------------------------------------------------
     2. Scroll Progress Line + Floating Corner Menu Trigger + Drawer
     ------------------------------------------------------------------------ */
  const progressBar = document.getElementById("scrollProgress");
  const floatingMenuBtn = document.getElementById("floatingMenuBtn");
  const mobileMenuTrigger = document.getElementById("mobileMenuTrigger");
  const navDrawer = document.getElementById("navDrawer");
  const drawerBackdrop = document.getElementById("drawerBackdrop");
  const heroEl = document.getElementById("top");

  function setDrawerOpen(open) {
    navDrawer.classList.toggle("is-open", open);
    drawerBackdrop.classList.toggle("is-open", open);
    floatingMenuBtn.classList.toggle("is-open", open);
    floatingMenuBtn.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("drawer-open", open);
  }

  floatingMenuBtn?.addEventListener("click", () => {
    setDrawerOpen(!navDrawer.classList.contains("is-open"));
  });
  mobileMenuTrigger?.addEventListener("click", () => setDrawerOpen(true));
  drawerBackdrop?.addEventListener("click", () => setDrawerOpen(false));
  document.querySelectorAll("[data-drawer-link]").forEach((link) => {
    link.addEventListener("click", () => setDrawerOpen(false));
  });

  let lastScrollY = window.scrollY;
  let scrollVelocity = 0;

  function onScroll() {
    const y = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (progressBar) {
      progressBar.style.width = `${Math.min(100, (y / maxScroll) * 100)}%`;
    }
    const heroHeight = heroEl ? heroEl.offsetHeight : 640;
    floatingMenuBtn?.classList.toggle("is-visible", y > heroHeight * 0.45);

    const delta = y - lastScrollY;
    scrollVelocity = Math.max(-45, Math.min(45, delta));
    lastScrollY = y;
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ------------------------------------------------------------------------
     3. Smooth Scroll-Reactive Giant Name Marquee (Zero Scroll-Jacking)
     ------------------------------------------------------------------------ */
  const marqueeTrack = document.getElementById("marqueeTrack");
  if (marqueeTrack && !prefersReducedMotion) {
    let offset = 0;
    let direction = -1;
    let heroInView = true;

    const heroObserver = new IntersectionObserver(
      (entries) => {
        heroInView = entries[0].isIntersecting;
      },
      { threshold: 0.01 }
    );
    if (heroEl) heroObserver.observe(heroEl);

    function tickMarquee() {
      if (heroInView) {
        if (Math.abs(scrollVelocity) > 0.6) {
          direction = scrollVelocity > 0 ? -1 : 1;
        }
        const halfWidth = marqueeTrack.scrollWidth / 2;
        if (halfWidth > 0) {
          const speed = 0.72 + Math.min(4.2, Math.abs(scrollVelocity) * 0.14);
          offset += direction * speed;
          if (offset <= -halfWidth) offset += halfWidth;
          if (offset >= 0) offset -= halfWidth;
          marqueeTrack.style.transform = `translate3d(${offset.toFixed(2)}px, 0, 0)`;
        }
        scrollVelocity *= 0.9;
      }
      requestAnimationFrame(tickMarquee);
    }

    requestAnimationFrame(tickMarquee);
  }

  /* ------------------------------------------------------------------------
     4. Sculptural 60 FPS 3D-Projected Wireframe Sphere (Hero Centerpiece)
        Automatically pauses when Hero is scrolled out of viewport.
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById("heroCanvas");
  const portraitSlot = document.getElementById("heroPortraitSlot");
  const hasPortrait = portraitSlot && !portraitSlot.classList.contains("is-hidden");

  if (canvas && !hasPortrait) {
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let canvasVisible = true;
    let pointerX = 0;
    let pointerY = 0;
    let smoothX = 0;
    let smoothY = 0;
    let angleY = 0;
    let angleX = 0.28;

    const latRings = [-60, -36, -12, 12, 36, 60];
    const lonSteps = 12;
    const segments = 56;

    function resizeCanvas() {
      if (!heroEl) return;
      width = heroEl.clientWidth;
      height = heroEl.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas, { passive: true });

    if (isFinePointer) {
      window.addEventListener(
        "mousemove",
        (e) => {
          pointerX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
          pointerY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
        },
        { passive: true }
      );
    }

    const canvasObserver = new IntersectionObserver(
      (entries) => {
        canvasVisible = entries[0].isIntersecting;
      },
      { threshold: 0.01 }
    );
    if (heroEl) canvasObserver.observe(heroEl);

    function project(x, y, z, radius, cx, cy, cosY, sinY, cosX, sinX) {
      const rx = x * cosY - z * sinY;
      const rz1 = x * sinY + z * cosY;
      const ry = y * cosX - rz1 * sinX;
      const rz = y * sinX + rz1 * cosX;
      const fov = 3.2;
      const scale = fov / (fov - rz);
      return {
        px: cx + rx * radius * scale,
        py: cy + ry * radius * scale,
        depth: rz,
      };
    }

    function drawFrame() {
      if (canvasVisible) {
        ctx.clearRect(0, 0, width, height);

        smoothX += (pointerX - smoothX) * 0.05;
        smoothY += (pointerY - smoothY) * 0.05;
        if (!prefersReducedMotion) {
          angleY += 0.0026;
        }

        const rotY = angleY + smoothX * 0.45;
        const rotX = angleX + smoothY * 0.25;
        const cosY = Math.cos(rotY);
        const sinY = Math.sin(rotY);
        const cosX = Math.cos(rotX);
        const sinX = Math.sin(rotX);

        const radius = Math.min(width, height) * (width < 640 ? 0.31 : 0.275);
        const cx = width * (width < 900 ? 0.5 : 0.455) + smoothX * 14;
        const cy = height * 0.42 + smoothY * 10;

        const halo = ctx.createRadialGradient(cx, cy, radius * 0.1, cx, cy, radius * 1.45);
        halo.addColorStop(0, "rgba(40, 85, 255, 0.14)");
        halo.addColorStop(0.45, "rgba(244, 242, 237, 0.04)");
        halo.addColorStop(1, "rgba(20, 22, 24, 0)");
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(cx, cy, radius * 1.45, 0, Math.PI * 2);
        ctx.fill();

        ctx.lineWidth = 1;
        for (const deg of latRings) {
          const phi = (deg * Math.PI) / 180;
          const y = Math.sin(phi);
          const ringR = Math.cos(phi);
          ctx.beginPath();
          for (let i = 0; i <= segments; i++) {
            const theta = (i / segments) * Math.PI * 2;
            const p = project(
              Math.cos(theta) * ringR,
              y,
              Math.sin(theta) * ringR,
              radius,
              cx,
              cy,
              cosY,
              sinY,
              cosX,
              sinX
            );
            if (i === 0) ctx.moveTo(p.px, p.py);
            else ctx.lineTo(p.px, p.py);
          }
          ctx.strokeStyle = "rgba(244, 242, 237, 0.11)";
          ctx.stroke();
        }

        for (let m = 0; m < lonSteps; m++) {
          const theta = (m / lonSteps) * Math.PI;
          ctx.beginPath();
          for (let i = 0; i <= segments; i++) {
            const phi = (i / segments) * Math.PI * 2;
            const x = Math.cos(phi) * Math.cos(theta);
            const y = Math.sin(phi);
            const z = Math.cos(phi) * Math.sin(theta);
            const p = project(x, y, z, radius, cx, cy, cosY, sinY, cosX, sinX);
            if (i === 0) ctx.moveTo(p.px, p.py);
            else ctx.lineTo(p.px, p.py);
          }
          ctx.strokeStyle = m % 3 === 0 ? "rgba(244, 242, 237, 0.16)" : "rgba(244, 242, 237, 0.075)";
          ctx.stroke();
        }

        ctx.beginPath();
        const orbitR = 1.24;
        for (let i = 0; i <= 72; i++) {
          const t = (i / 72) * Math.PI * 2;
          const ox = Math.cos(t) * orbitR;
          const oy = Math.sin(t) * 0.32;
          const oz = Math.sin(t) * orbitR;
          const p = project(ox, oy, oz, radius, cx, cy, cosY, sinY, cosX, sinX);
          if (i === 0) ctx.moveTo(p.px, p.py);
          else ctx.lineTo(p.px, p.py);
        }
        ctx.strokeStyle = "rgba(40, 85, 255, 0.42)";
        ctx.lineWidth = 1.25;
        ctx.stroke();

        const nodeT = angleY * 2.2;
        const np = project(
          Math.cos(nodeT) * orbitR,
          Math.sin(nodeT) * 0.32,
          Math.sin(nodeT) * orbitR,
          radius,
          cx,
          cy,
          cosY,
          sinY,
          cosX,
          sinX
        );
        ctx.fillStyle = "#4d74ff";
        ctx.beginPath();
        ctx.arc(np.px, np.py, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        requestAnimationFrame(drawFrame);
      }
    }

    drawFrame();
  }

  /* ------------------------------------------------------------------------
     5. Magnetic Tactile Hover (Desktop Pointer Only)
     ------------------------------------------------------------------------ */
  if (isFinePointer && !prefersReducedMotion) {
    document.querySelectorAll(".magnetic").forEach((el) => {
      const label = el.querySelector(".magnetic-circle-label");
      const strength = el.classList.contains("magnetic-circle") ? 0.28 : 0.18;

      el.addEventListener("mousemove", (e) => {
        const rect = el.getBoundingClientRect();
        const relX = e.clientX - (rect.left + rect.width / 2);
        const relY = e.clientY - (rect.top + rect.height / 2);
        el.style.transform = `translate3d(${(relX * strength).toFixed(1)}px, ${(relY * strength).toFixed(1)}px, 0)`;
        if (label) {
          label.style.transform = `translate3d(${(relX * 0.12).toFixed(1)}px, ${(relY * 0.12).toFixed(1)}px, 0)`;
        }
      });

      el.addEventListener("mouseleave", () => {
        el.style.transform = "";
        if (label) label.style.transform = "";
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. Clear Inline Capability Accordion
     ------------------------------------------------------------------------ */
  const capabilityItems = document.querySelectorAll(".capability-item");
  capabilityItems.forEach((item) => {
    const trigger = item.querySelector(".capability-trigger");
    trigger?.addEventListener("click", () => {
      const willOpen = !item.classList.contains("is-open");
      capabilityItems.forEach((other) => {
        other.classList.remove("is-open");
        other.querySelector(".capability-trigger")?.setAttribute("aria-expanded", "false");
      });
      if (willOpen) {
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });

  /* ------------------------------------------------------------------------
     7. Smooth GPU Scroll Reveals
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll(".reveal");
  if (!prefersReducedMotion && "IntersectionObserver" in window) {
    const revObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => revObs.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-in"));
  }

  /* ------------------------------------------------------------------------
     8. Live Munich Local Time (Europe/Berlin)
     ------------------------------------------------------------------------ */
  const munichTimeEl = document.getElementById("munichTime");
  function updateMunichClock() {
    if (!munichTimeEl) return;
    const locale = currentLang === "de" ? "de-DE" : "en-GB";
    try {
      const now = new Date();
      const timeStr = new Intl.DateTimeFormat(locale, {
        timeZone: "Europe/Berlin",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      }).format(now);
      const tzPart =
        new Intl.DateTimeFormat(locale, {
          timeZone: "Europe/Berlin",
          timeZoneName: "short",
        })
          .formatToParts(now)
          .find((p) => p.type === "timeZoneName")?.value || (currentLang === "de" ? "MEZ" : "CET");
      munichTimeEl.textContent = `${timeStr} ${tzPart}`;
    } catch {
      munichTimeEl.textContent = "Munich · CET";
    }
  }
  setInterval(updateMunichClock, 1000);

  /* ------------------------------------------------------------------------
     9. 1-Click Email Copy with Subtle Toast Feedback
     ------------------------------------------------------------------------ */
  const copyBtn = document.getElementById("copyEmailBtn");
  const copyFeedback = document.getElementById("copyFeedback");
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-shown");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-shown"), 2400);
  }

  copyBtn?.addEventListener("click", async () => {
    const email = copyBtn.dataset.email || "phil.pukropski@gmail.com";
    const dict = I18N[currentLang];
    try {
      await navigator.clipboard.writeText(email);
      if (copyFeedback) copyFeedback.textContent = dict.copy_done;
      showToast(dict.toast_copied);
      setTimeout(() => {
        if (copyFeedback) copyFeedback.textContent = I18N[currentLang].copy_hint;
      }, 2200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });

  /* ------------------------------------------------------------------------
     10. Bilingual Legal Modals: Impressum & Datenschutz (Clean, no dev hints)
     ------------------------------------------------------------------------ */
  const legalBackdrop = document.getElementById("legalBackdrop");
  const legalTitle = document.getElementById("legalModalTitle");
  const legalBody = document.getElementById("legalModalBody");
  const legalCloseBtn = document.getElementById("legalCloseBtn");

  const LEGAL_CONTENT = {
    de: {
      impressum: {
        title: "Impressum",
        html: `
          <h4>Angaben gemäß § 5 DDG</h4>
          <p><strong>Phil Pukropski</strong><br>München, Deutschland<br>Ladungsfähige Anschrift auf Anfrage per E-Mail (Geschäftsadresse in Einrichtung).</p>
          <h4>Kontakt</h4>
          <p>E-Mail: <a href="mailto:phil.pukropski@gmail.com" style="text-decoration:underline;">phil.pukropski@gmail.com</a></p>
          <h4>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h4>
          <p>Phil Pukropski, München.</p>
          <h4>Haftung für Inhalte &amp; externe Links</h4>
          <p>Die Inhalte dieser Website wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte sowie für Inhalte verlinkter externer Seiten Dritter wird keine Gewähr übernommen. Verantwortlich für verlinkte Inhalte ist stets der jeweilige Anbieter.</p>
        `,
      },
      datenschutz: {
        title: "Datenschutzerklärung",
        html: `
          <h4>1. Überblick</h4>
          <p>Diese Website speichert <strong>keine Tracking-Cookies</strong>, verwendet keine Werbe- oder Analyse-Tracker und verarbeitet nur die technisch notwendigen Verbindungsdaten zur Auslieferung der Seite.</p>
          <h4>2. Verantwortlicher</h4>
          <p>Phil Pukropski, München · Kontakt: <a href="mailto:phil.pukropski@gmail.com" style="text-decoration:underline;">phil.pukropski@gmail.com</a></p>
          <h4>3. Hosting über GitHub Pages</h4>
          <p>Diese statische Website wird über GitHub Pages (GitHub Inc., 88 Colin P Kelly Jr St, San Francisco, CA 94107, USA) bereitgestellt. Beim Aufruf speichert der Hoster aus Sicherheitsgründen temporär Server-Logfiles (z. B. IP-Adresse, Zeitpunkt, Browsertyp) auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO.</p>
          <h4>4. Schriftarten (100 % lokal eingebunden)</h4>
          <p>Alle Schriftarten werden direkt über diese Website ausgeliefert. Es findet <strong>keine Verbindung zu externen Font-Servern</strong> (wie Google Fonts) oder Drittanbieter-CDNs statt.</p>
          <h4>5. Kontaktaufnahme per E-Mail</h4>
          <p>Wenn Sie per E-Mail Kontakt aufnehmen, werden Ihre Angaben ausschließlich zur Bearbeitung Ihrer Anfrage verarbeitet (Art. 6 Abs. 1 lit. b bzw. f DSGVO) und nicht ohne Ihre Einwilligung an Dritte weitergegeben.</p>
          <h4>6. Ihre Rechte</h4>
          <p>Sie haben jederzeit das Recht auf Auskunft, Berichtigung, Löschung oder Einschränkung der Verarbeitung Ihrer gespeicherten personenbezogenen Daten gemäß DSGVO sowie ein Beschwerderecht bei der zuständigen Datenschutzaufsichtsbehörde.</p>
        `,
      },
    },
    en: {
      impressum: {
        title: "Imprint (Impressum)",
        html: `
          <h4>Information pursuant to § 5 DDG (German Digital Services Act)</h4>
          <p><strong>Phil Pukropski</strong><br>Munich, Germany<br>Summonable business address available upon request via email.</p>
          <h4>Contact</h4>
          <p>Email: <a href="mailto:phil.pukropski@gmail.com" style="text-decoration:underline;">phil.pukropski@gmail.com</a></p>
          <h4>Editorial Responsibility (§ 18 Abs. 2 MStV)</h4>
          <p>Phil Pukropski, Munich, Germany.</p>
          <h4>Liability for Content &amp; External Links</h4>
          <p>The contents of this site were created with the utmost care. However, no guarantee can be given for accuracy, completeness, or timeliness. External third-party links remain the sole responsibility of their respective operators.</p>
        `,
      },
      datenschutz: {
        title: "Privacy Policy (GDPR)",
        html: `
          <h4>1. Overview</h4>
          <p>This website sets <strong>zero tracking cookies</strong>, uses no advertising or analytics trackers, and only processes technically necessary connection metadata required to serve static files.</p>
          <h4>2. Controller</h4>
          <p>Phil Pukropski, Munich, Germany · Contact: <a href="mailto:phil.pukropski@gmail.com" style="text-decoration:underline;">phil.pukropski@gmail.com</a></p>
          <h4>3. Hosting via GitHub Pages</h4>
          <p>This static website is hosted via GitHub Pages (GitHub Inc., 88 Colin P Kelly Jr St, San Francisco, CA 94107, USA). For security and reliability, temporary server access logs (e.g., IP address, timestamp, browser type) may be processed under Art. 6(1)(f) GDPR.</p>
          <h4>4. Fonts (100 % Self-Hosted)</h4>
          <p>All fonts are served directly from this repository. There are <strong>zero external requests to third-party font CDNs</strong> such as Google Fonts.</p>
          <h4>5. Email Inquiries</h4>
          <p>If you contact me via email, your message is used solely to process and respond to your inquiry (Art. 6(1)(b)/(f) GDPR) and is never shared with third parties without consent.</p>
          <h4>6. Your Rights</h4>
          <p>Under the GDPR, you have the right to access, rectify, delete, or restrict the processing of your personal data at any time, as well as the right to lodge a complaint with a supervisory authority.</p>
        `,
      },
    },
  };

  function openLegal(key) {
    const entry = LEGAL_CONTENT[currentLang]?.[key];
    if (!entry || !legalBackdrop) return;
    setDrawerOpen(false);
    legalTitle.textContent = entry.title;
    legalBody.innerHTML = entry.html;
    legalBackdrop.classList.add("is-open");
    legalBackdrop.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  }

  function closeLegal() {
    if (!legalBackdrop) return;
    legalBackdrop.classList.remove("is-open");
    legalBackdrop.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  }

  document.querySelectorAll("[data-open-legal]").forEach((btn) => {
    btn.addEventListener("click", () => openLegal(btn.dataset.openLegal));
  });
  legalCloseBtn?.addEventListener("click", closeLegal);
  legalBackdrop?.addEventListener("click", (e) => {
    if (e.target === legalBackdrop) closeLegal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeLegal();
      setDrawerOpen(false);
    }
  });

  // Initialize language immediately on load
  applyLanguage(currentLang, false);
})();
