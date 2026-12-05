(() => {
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Theme toggle with localStorage persistence
  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    root.setAttribute("data-theme", savedTheme);
  }

  themeToggle?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("portfolio-theme", next);
  });

  // Mobile nav menu
  menuToggle?.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });

  // Project category filtering with pop-in animation
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;

      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });

      projectCards.forEach((card) => {
        const categories = (card.dataset.categories || "").split(/\s+/);
        const visible = filter === "all" || categories.includes(filter);
        card.classList.toggle("hidden", !visible);
        if (visible && !reduceMotion) {
          card.classList.remove("fx-filter-in");
          void card.offsetWidth;
          card.classList.add("fx-filter-in");
        }
      });
    });
  });

  // One-click email copy
  copyEmailBtn?.addEventListener("click", async () => {
    const email = copyEmailBtn.dataset.email;
    const original = copyEmailBtn.textContent;
    try {
      await navigator.clipboard.writeText(email);
      copyEmailBtn.textContent = "Copied: " + email;
    } catch {
      copyEmailBtn.textContent = email;
    }
    setTimeout(() => {
      copyEmailBtn.textContent = original;
    }, 2000);
  });

  if (reduceMotion) return;

  // 1. Top Scroll-Progress Laser Bar
  const progressBar = document.createElement("div");
  progressBar.className = "scroll-progress-bar";
  document.body.appendChild(progressBar);

  const updateScrollBar = () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
    progressBar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
  };
  window.addEventListener("scroll", updateScrollBar, { passive: true });
  updateScrollBar();

  // 2. Interactive Neural Constellation Canvas in Hero
  const hero = document.querySelector(".hero");
  if (hero) {
    const canvas = document.createElement("canvas");
    canvas.className = "hero-neural-canvas";
    hero.prepend(canvas);
    const ctx = canvas.getContext("2d");

    let width = 0;
    let height = 0;
    let nodes = [];
    const mouse = { x: -9999, y: -9999 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = hero.clientWidth;
      height = hero.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(48, Math.max(22, Math.floor((width * height) / 18000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        r: Math.random() * 1.6 + 1.1
      }));
    };

    hero.addEventListener("mousemove", (e) => {
      const rect = hero.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });
    hero.addEventListener("mouseleave", () => {
      mouse.x = -9999;
      mouse.y = -9999;
    });

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const isLight = root.getAttribute("data-theme") === "light";
      const nodeColor = isLight ? "rgba(14, 116, 144, 0.45)" : "rgba(56, 189, 248, 0.55)";
      const lineRGB = isLight ? "14, 116, 144" : "56, 189, 248";

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        const dxm = n.x - mouse.x;
        const dym = n.y - mouse.y;
        const distM = Math.hypot(dxm, dym);
        if (distM < 130 && distM > 0) {
          n.x += (dxm / distM) * 0.7;
          n.y += (dym / distM) * 0.7;
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = nodeColor;
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dist = Math.hypot(n.x - m.x, n.y - m.y);
          if (dist < 135) {
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(${lineRGB}, ${(1 - dist / 135) * 0.22})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    requestAnimationFrame(draw);
  }

  // 3. 3D Perspective Tilt + Radial Mouse Spotlight
  const tiltCards = document.querySelectorAll(
    ".project-card, .pillar-card, .metric-card, .timeline-card"
  );
  tiltCards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rx = ((y / rect.height) - 0.5) * -6;
      const ry = ((x / rect.width) - 0.5) * 6;
      card.style.setProperty("--mx", `${x}px`);
      card.style.setProperty("--my", `${y}px`);
      card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-3px)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });

  // 4. Scramble-Decode Effect on Metric Values
  const GLYPHS = "0123456789ABCDEF%+-./";
  document.querySelectorAll(".metric-value").forEach((el, idx) => {
    const finalText = el.textContent.trim();
    let frame = 0;
    const totalFrames = 18 + idx * 4;
    const timer = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      el.textContent = finalText
        .split("")
        .map((ch, i) => {
          if (ch === " " || i / finalText.length < progress) return ch;
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        })
        .join("");
      if (frame >= totalFrames) {
        el.textContent = finalText;
        clearInterval(timer);
      }
    }, 28);
  });

  // 5. Staggered Scroll-Reveal
  const revealTargets = document.querySelectorAll(
    ".section-header, .pillar-card, .project-card, .timeline-card, .skill-group, .metric-card"
  );
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
  );

  revealTargets.forEach((el, idx) => {
    el.classList.add("fx-reveal");
    el.style.transitionDelay = `${Math.min((idx % 4) * 65, 195)}ms`;
    observer.observe(el);
  });

  // 6. Magnetic CTA Buttons
  document.querySelectorAll(".btn-primary, .btn-secondary").forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      const rect = btn.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.16;
      btn.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "";
    });
  });

  // 7. Infinite Telemetry Signal Marquee
  if (hero) {
    const signals = [
      "ISRO GeoNLI · Rank 10 / IITs",
      "DistilBERT INT8 · -24.3% Latency",
      "DIOR-R Grounding · 0.6068 Recall",
      "RoleScout AI · Hybrid BM25 + SVD",
      "OpsPilot · Autonomous Browser Agent",
      "LeetCode · 500+ Solved · 1800+ Rating",
      "FastAPI · SQLAlchemy · Docker"
    ];
    const marquee = document.createElement("div");
    marquee.className = "signal-marquee";
    marquee.setAttribute("aria-hidden", "true");
    const itemsHtml = [...signals, ...signals]
      .map((s) => `<span class="signal-item"><span class="signal-dot"></span>${s}</span>`)
      .join("");
    marquee.innerHTML = `<div class="signal-track">${itemsHtml}</div>`;
    hero.insertAdjacentElement("afterend", marquee);
  }

  // 8. Lagging Orbital Cursor Halo + Click Sonar Ripple (desktop fine pointer)
  if (window.matchMedia("(pointer: fine)").matches) {
    const halo = document.createElement("div");
    halo.className = "cursor-halo";
    document.body.appendChild(halo);

    let hx = -100;
    let hy = -100;
    let tx = -100;
    let ty = -100;

    window.addEventListener("mousemove", (e) => {
      tx = e.clientX;
      ty = e.clientY;
    });

    const loopHalo = () => {
      hx += (tx - hx) * 0.16;
      hy += (ty - hy) * 0.16;
      halo.style.left = `${hx}px`;
      halo.style.top = `${hy}px`;
      requestAnimationFrame(loopHalo);
    };
    requestAnimationFrame(loopHalo);

    document.querySelectorAll("a, button, .project-card").forEach((el) => {
      el.addEventListener("mouseenter", () => halo.classList.add("is-active"));
      el.addEventListener("mouseleave", () => halo.classList.remove("is-active"));
    });

    window.addEventListener("click", (e) => {
      const ring = document.createElement("div");
      ring.className = "sonar-ring";
      ring.style.left = `${e.clientX}px`;
      ring.style.top = `${e.clientY}px`;
      document.body.appendChild(ring);
      ring.addEventListener("animationend", () => ring.remove());
    });
  }
})();
