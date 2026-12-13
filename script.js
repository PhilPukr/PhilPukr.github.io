/* ==========================================================================
   Phil Pukropski — Interactive Motion & Utility Layer (Zero Dependencies)
   - Fast curtain preloader (session-aware)
   - 60 FPS 3D-projected geodesic sculpture canvas (auto-pauses off-screen)
   - Scroll-reactive smooth marquee (zero scroll-jacking!)
   - Magnetic buttons with inner-label parallax
   - Clean inline capability accordion
   - Live Munich clock, 1-click email copy & legal modals
   ========================================================================== */

(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isFinePointer = window.matchMedia("(pointer: fine)").matches;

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
      const words = ["Servus", "Hallo", "Hello"];
      let idx = 0;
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

    // Precompute latitude & longitude points of an architectural precision globe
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

        // Soft volumetric core halo behind sculpture
        const halo = ctx.createRadialGradient(cx, cy, radius * 0.1, cx, cy, radius * 1.45);
        halo.addColorStop(0, "rgba(40, 85, 255, 0.14)");
        halo.addColorStop(0.45, "rgba(244, 242, 237, 0.04)");
        halo.addColorStop(1, "rgba(20, 22, 24, 0)");
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(cx, cy, radius * 1.45, 0, Math.PI * 2);
        ctx.fill();

        // Latitude rings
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

        // Longitude meridians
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

        // Tilted Precision Cobalt Orbital Ring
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

        // Single Subtle Orbiting Node (Munich Precision Beacon)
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
     6. Clear Inline Capability Accordion (Replaces Confusing Hover Modal)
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
    try {
      const now = new Date();
      const timeStr = new Intl.DateTimeFormat("de-DE", {
        timeZone: "Europe/Berlin",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      }).format(now);
      const tzPart =
        new Intl.DateTimeFormat("de-DE", {
          timeZone: "Europe/Berlin",
          timeZoneName: "short",
        })
          .formatToParts(now)
          .find((p) => p.type === "timeZoneName")?.value || "MEZ";
      munichTimeEl.textContent = `${timeStr} ${tzPart}`;
    } catch {
      munichTimeEl.textContent = "München · CET";
    }
  }
  updateMunichClock();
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
    try {
      await navigator.clipboard.writeText(email);
      if (copyFeedback) copyFeedback.textContent = "Kopiert ✓";
      showToast("E-Mail kopiert: phil.pukropski@gmail.com");
      setTimeout(() => {
        if (copyFeedback) copyFeedback.textContent = "1 Klick";
      }, 2200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });

  /* ------------------------------------------------------------------------
     10. Legal Modals: Impressum (§ 5 DDG) & Datenschutz (DSGVO)
     ------------------------------------------------------------------------ */
  const legalBackdrop = document.getElementById("legalBackdrop");
  const legalTitle = document.getElementById("legalModalTitle");
  const legalBody = document.getElementById("legalModalBody");
  const legalCloseBtn = document.getElementById("legalCloseBtn");

  const LEGAL_CONTENT = {
    impressum: {
      title: "Impressum",
      html: `
        <h4>Angaben gemäß § 5 DDG</h4>
        <p><strong>Phil Pukropski</strong></p>
        <div class="placeholder-note">
          Hinweis vor geschäftlicher Verbreitung: Bitte ergänze hier in <code>script.js</code> noch deine ladungsfähige Anschrift (Straße, Hausnummer, PLZ München).
        </div>
        <p>München, Deutschland</p>
        <h4>Kontakt</h4>
        <p>E-Mail: <a href="mailto:phil.pukropski@gmail.com" style="text-decoration:underline;">phil.pukropski@gmail.com</a></p>
        <h4>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h4>
        <p>Phil Pukropski, Anschrift wie oben.</p>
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
  };

  function openLegal(key) {
    const entry = LEGAL_CONTENT[key];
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
})();
