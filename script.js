/**
 * ============================================================================
 * ROYAL GOLDEN 51ST WEDDING ANNIVERSARY — INTERACTIVE SCRIPT
 * ============================================================================
 */

(function () {
  "use strict";

  const config = window.INVITATION_CONFIG || {};
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // DOM References
  const sections = Array.from(document.querySelectorAll(".section"));
  const stageDots = Array.from(document.querySelectorAll(".stage-dot"));
  const envelopeEl = document.getElementById("royal-envelope");
  const waxSealEl = document.getElementById("wax-seal");
  const dustCanvas = document.getElementById("dust-canvas");

  const btnToMemories = document.getElementById("btn-to-memories");
  const btnToCelebration = document.getElementById("btn-to-celebration");

  // Notebook Elements
  const notebookBook = document.getElementById("notebook-book");
  const memoryImage = document.getElementById("memory-image");
  const memoryChapterStamp = document.getElementById("memory-chapter-stamp");
  const memoryHeading = document.getElementById("memory-heading");
  const memoryCaption = document.getElementById("memory-caption");
  const pageIndicator = document.getElementById("page-indicator");
  const polaroidPhotoBtn = document.getElementById("polaroid-photo-btn");
  const btnPrevPage = document.getElementById("btn-prev-page");
  const btnNextPage = document.getElementById("btn-next-page");
  const notebookDots = Array.from(document.querySelectorAll(".nb-dot"));

  // Lightbox Elements
  const lightbox = document.getElementById("photo-lightbox");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxImage = document.getElementById("lightbox-image");
  const lightboxHeading = document.getElementById("lightbox-heading");
  const lightboxText = document.getElementById("lightbox-text");

  // Celebration Elements
  const eventAddressLink = document.getElementById("event-address-link");

  // Audio & Toast
  const bgMusic = document.getElementById("bg-music");
  const musicToggle = document.getElementById("music-toggle");
  const toastEl = document.getElementById("toast");

  // State
  let currentSectionId = "section-envelope";
  const visitedSections = new Set(["section-envelope"]);
  let isEnvelopeOpening = false;
  let hasOpenedEnvelope = false;
  let currentMemoryIndex = 0;
  let isMusicPlaying = false;
  let musicAvailable = true;
  let toastTimer = null;
  let dustAnimId = null;

  const memories = Array.isArray(config.memories) && config.memories.length > 0
    ? config.memories
    : [];

  // Fallback SVG data URI if a photograph file is missing
  const FALLBACK_PHOTO_URI =
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 600'%3E%3Crect width='800' height='600' fill='%23EFE4D1'/%3E%3Crect x='28' y='28' width='744' height='544' fill='none' stroke='%23C6A15B' stroke-width='2'/%3E%3Ctext x='400' y='290' text-anchor='middle' font-family='Georgia, serif' font-size='28' fill='%2394713C'%3EFamily Memory Photograph%3C/text%3E%3Ctext x='400' y='330' text-anchor='middle' font-family='sans-serif' font-size='16' fill='%236E5B47'%3EAdd your photo in assets/images/%3C/text%3E%3C/svg%3E";

  /* --------------------------------------------------------------------------
     1. HYDRATE CONTENT FROM CENTRALIZED CONFIG
     -------------------------------------------------------------------------- */
  function setText(id, value) {
    const el = document.getElementById(id);
    if (el && typeof value === "string") {
      el.textContent = value;
    }
  }

  function hydrateConfig() {
    if (config.envelope) {
      setText("env-eyebrow", config.envelope.eyebrow);
      setText("env-subtitle", config.envelope.subtitle);
      setText("env-instruction-text", config.envelope.instruction);
      setText("env-seal-monogram", config.envelope.sealMonogram || config.anniversaryNumber);
    }

    if (config.letter) {
      setText("letter-emblem-number", config.anniversaryNumber);
      setText("letter-heading", config.letter.heading);
      setText("letter-intro", config.letter.intro);
      setText("letter-milestone", config.letter.milestoneHeadline || config.anniversaryTitle);
      setText("letter-subtext", config.letter.milestoneSubtext);
      setText("couple-grandfather", config.grandfatherName);
      setText("couple-grandmother", config.grandmotherName);
      setText("letter-closing", config.letter.closingBody);
      setText("letter-signoff", config.letter.signOff);
      setText("btn-to-memories-text", config.letter.continueButtonText);
    }

    setText("memories-title", config.memoriesSectionTitle);
    setText("btn-to-celebration-text", config.memoriesContinueButtonText);

    if (config.celebration) {
      const c = config.celebration;
      setText("celebration-heading", c.heading);
      setText("celebration-subtext", c.supportingMessage);
      setText("event-date", c.eventDate);
      setText("event-time", c.eventTime);
      setText("event-venue", c.venueName);
      setText("event-address", c.venueAddress);
      setText("footer-line-1", c.footerLine1);
      setText("footer-line-2", c.footerLine2);
      setText("footer-signature", c.footerSignature);

      if (eventAddressLink && c.googleMapsUrl) {
        eventAddressLink.href = c.googleMapsUrl;
      }
    }

    if (bgMusic && config.music && config.music.src) {
      bgMusic.src = config.music.src;
      bgMusic.volume = 0;
    } else {
      musicAvailable = false;
    }
  }

  /* --------------------------------------------------------------------------
     2. TOAST NOTIFICATION
     -------------------------------------------------------------------------- */
  function showToast(message) {
    if (!toastEl) return;
    clearTimeout(toastTimer);
    toastEl.textContent = message;
    toastEl.hidden = false;
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2800);
  }

  /* --------------------------------------------------------------------------
     3. BACKGROUND MUSIC WITH GRACEFUL FALLBACK
     -------------------------------------------------------------------------- */
  function updateMusicButtonUI() {
    if (!musicToggle) return;
    musicToggle.classList.toggle("is-playing", isMusicPlaying);
    musicToggle.classList.toggle("is-muted", !isMusicPlaying && hasOpenedEnvelope);
    musicToggle.setAttribute("aria-pressed", String(isMusicPlaying));
    musicToggle.setAttribute(
      "aria-label",
      isMusicPlaying ? "Pause background music" : "Play background music"
    );
  }

  function fadeVolume(target, durationMs = 1200) {
    if (!bgMusic) return;
    const startVol = bgMusic.volume;
    const startTime = performance.now();

    function step(now) {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      bgMusic.volume = startVol + (target - startVol) * progress;
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    }
    requestAnimationFrame(step);
  }

  function startMusicOnGesture() {
    if (!bgMusic || !musicAvailable || isMusicPlaying) return;
    const targetVol = (config.music && typeof config.music.targetVolume === "number")
      ? config.music.targetVolume
      : 0.35;

    try {
      const playPromise = bgMusic.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise
          .then(() => {
            isMusicPlaying = true;
            fadeVolume(targetVol, 1400);
            updateMusicButtonUI();
          })
          .catch(() => {
            // Missing file or autoplay restriction: fail silently without breaking UX
            isMusicPlaying = false;
            updateMusicButtonUI();
          });
      }
    } catch {
      isMusicPlaying = false;
      updateMusicButtonUI();
    }
  }

  if (bgMusic) {
    bgMusic.addEventListener("error", () => {
      musicAvailable = false;
      isMusicPlaying = false;
      updateMusicButtonUI();
    });
  }

  if (musicToggle) {
    musicToggle.addEventListener("click", () => {
      if (!bgMusic || !musicAvailable) {
        showToast("Add background-music.mp3 to assets/music/ to enable audio");
        return;
      }

      if (isMusicPlaying) {
        bgMusic.pause();
        isMusicPlaying = false;
        updateMusicButtonUI();
      } else {
        startMusicOnGesture();
      }
    });
  }

  /* --------------------------------------------------------------------------
     4. SUBTLE GOLDEN DUST PARTICLES (SECTION 1)
     -------------------------------------------------------------------------- */
  function initDustParticles() {
    if (!dustCanvas || prefersReducedMotion) return;
    const ctx = dustCanvas.getContext("2d");
    if (!ctx) return;

    let width = (dustCanvas.width = window.innerWidth);
    let height = (dustCanvas.height = window.innerHeight);

    const particles = Array.from({ length: 22 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.8 + Math.random() * 1.8,
      vx: (Math.random() - 0.5) * 0.22,
      vy: -0.15 - Math.random() * 0.25,
      alpha: 0.2 + Math.random() * 0.45,
    }));

    function draw() {
      if (currentSectionId !== "section-envelope") {
        dustAnimId = null;
        return;
      }
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) p.y = height + 10;
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(198, 161, 91, ${p.alpha})`;
        ctx.fill();
      }
      dustAnimId = requestAnimationFrame(draw);
    }

    window.addEventListener("resize", () => {
      width = dustCanvas.width = window.innerWidth;
      height = dustCanvas.height = window.innerHeight;
    });

    dustAnimId = requestAnimationFrame(draw);
  }

  /* --------------------------------------------------------------------------
     5. SECTION NAVIGATION & STAGE PROGRESS
     -------------------------------------------------------------------------- */
  function updateStageDots(activeId) {
    stageDots.forEach((dot) => {
      const target = dot.dataset.target;
      dot.classList.toggle("is-active", target === activeId);
      dot.classList.toggle("is-visited", visitedSections.has(target));
    });
  }

  function resetEnvelopeVisuals() {
    if (!envelopeEl || !waxSealEl) return;
    isEnvelopeOpening = false;
    envelopeEl.classList.remove("is-opening", "is-flap-open", "is-letter-rising");
    waxSealEl.classList.remove("is-cracking", "is-broken");
  }

  function goToSection(targetId) {
    if (targetId === currentSectionId) return;
    const currentEl = document.getElementById(currentSectionId);
    const targetEl = document.getElementById(targetId);
    if (!targetEl) return;

    visitedSections.add(targetId);
    updateStageDots(targetId);

    const finishTransition = () => {
      if (currentEl) {
        currentEl.classList.remove("is-active", "is-leaving");
        currentEl.hidden = true;
      }

      if (targetId === "section-envelope") {
        resetEnvelopeVisuals();
      }

      targetEl.hidden = false;
      currentSectionId = targetId;
      window.scrollTo({ top: 0, behavior: "instant" });

      requestAnimationFrame(() => {
        targetEl.classList.add("is-active");
      });

      if (targetId === "section-envelope" && !dustAnimId) {
        initDustParticles();
      }
    };

    if (prefersReducedMotion || !currentEl) {
      finishTransition();
      return;
    }

    currentEl.classList.add("is-leaving");
    currentEl.classList.remove("is-active");
    setTimeout(finishTransition, 360);
  }

  stageDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const target = dot.dataset.target;
      if (target) {
        goToSection(target);
      }
    });
  });

  /* --------------------------------------------------------------------------
     6. ENVELOPE OPENING SEQUENCE (SECTION 1 -> SECTION 2)
     -------------------------------------------------------------------------- */
  function openEnvelope() {
    if (isEnvelopeOpening || !envelopeEl || !waxSealEl) return;
    isEnvelopeOpening = true;
    hasOpenedEnvelope = true;

    startMusicOnGesture();

    if (prefersReducedMotion) {
      goToSection("section-letter");
      return;
    }

    envelopeEl.classList.add("is-opening");

    // 1. Crack the wax seal
    waxSealEl.classList.add("is-cracking");

    // 2. Split & dissolve the wax seal
    setTimeout(() => {
      waxSealEl.classList.add("is-broken");
    }, 360);

    // 3. Open the 3D envelope flap
    setTimeout(() => {
      envelopeEl.classList.add("is-flap-open");
    }, 680);

    // 4. Slide the cream invitation letter out
    setTimeout(() => {
      envelopeEl.classList.add("is-letter-rising");
    }, 1180);

    // 5. Transition smoothly into the Formal Invitation Letter
    setTimeout(() => {
      goToSection("section-letter");
    }, 2200);
  }

  if (envelopeEl) {
    envelopeEl.addEventListener("click", openEnvelope);
    envelopeEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openEnvelope();
      }
    });
  }

  if (btnToMemories) {
    btnToMemories.addEventListener("click", () => goToSection("section-memories"));
  }

  if (btnToCelebration) {
    btnToCelebration.addEventListener("click", () => goToSection("section-celebration"));
  }

  /* --------------------------------------------------------------------------
     7. VINTAGE MEMORY NOTEBOOK (SECTION 3)
     -------------------------------------------------------------------------- */
  function formatPageNumber(index, total) {
    const num = String(index + 1).padStart(2, "0");
    const tot = String(total).padStart(2, "0");
    return `${num} / ${tot}`;
  }

  function renderMemoryPage(index, animate = true) {
    if (memories.length === 0) return;
    const bounded = Math.max(0, Math.min(index, memories.length - 1));
    currentMemoryIndex = bounded;
    const item = memories[bounded];

    const applyContent = () => {
      if (memoryImage) {
        memoryImage.onerror = () => {
          memoryImage.onerror = null;
          memoryImage.src = FALLBACK_PHOTO_URI;
        };
        memoryImage.src = item.image;
        memoryImage.alt = item.alt || item.heading;
      }

      if (memoryChapterStamp) memoryChapterStamp.textContent = item.yearLabel || `Chapter ${bounded + 1}`;
      if (memoryHeading) memoryHeading.textContent = item.heading;
      if (memoryCaption) memoryCaption.textContent = item.caption;
      if (pageIndicator) pageIndicator.textContent = formatPageNumber(bounded, memories.length);

      notebookDots.forEach((dot, i) => {
        dot.classList.toggle("is-active", i === bounded);
      });

      if (btnPrevPage) btnPrevPage.disabled = bounded === 0;
      if (btnNextPage) btnNextPage.disabled = bounded === memories.length - 1;
    };

    if (!animate || prefersReducedMotion || !notebookBook) {
      applyContent();
      return;
    }

    notebookBook.classList.add("is-turning");
    setTimeout(() => {
      applyContent();
      notebookBook.classList.remove("is-turning");
    }, 200);
  }

  if (btnPrevPage) {
    btnPrevPage.addEventListener("click", () => {
      if (currentMemoryIndex > 0) {
        renderMemoryPage(currentMemoryIndex - 1, true);
      }
    });
  }

  if (btnNextPage) {
    btnNextPage.addEventListener("click", () => {
      if (currentMemoryIndex < memories.length - 1) {
        renderMemoryPage(currentMemoryIndex + 1, true);
      }
    });
  }

  // Mobile Swipe Gestures on Notebook
  if (notebookBook) {
    let touchStartX = 0;
    let touchStartY = 0;

    notebookBook.addEventListener(
      "touchstart",
      (e) => {
        if (e.touches.length !== 1) return;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      },
      { passive: true }
    );

    notebookBook.addEventListener(
      "touchend",
      (e) => {
        if (e.changedTouches.length !== 1) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;

        if (Math.abs(dx) > 45 && Math.abs(dy) < 60) {
          if (dx < 0 && currentMemoryIndex < memories.length - 1) {
            renderMemoryPage(currentMemoryIndex + 1, true);
          } else if (dx > 0 && currentMemoryIndex > 0) {
            renderMemoryPage(currentMemoryIndex - 1, true);
          }
        }
      },
      { passive: true }
    );
  }

  // Keyboard Arrow Navigation for Notebook
  document.addEventListener("keydown", (e) => {
    if (currentSectionId !== "section-memories") return;
    if (lightbox && lightbox.open) return;

    if (e.key === "ArrowRight" && currentMemoryIndex < memories.length - 1) {
      renderMemoryPage(currentMemoryIndex + 1, true);
    } else if (e.key === "ArrowLeft" && currentMemoryIndex > 0) {
      renderMemoryPage(currentMemoryIndex - 1, true);
    }
  });

  // Lightbox Modal
  function openLightbox() {
    if (!lightbox || memories.length === 0) return;
    const item = memories[currentMemoryIndex];
    if (lightboxImage) {
      lightboxImage.src = memoryImage ? memoryImage.src : item.image;
      lightboxImage.alt = item.alt || item.heading;
    }
    if (lightboxHeading) lightboxHeading.textContent = item.heading;
    if (lightboxText) lightboxText.textContent = item.caption;

    if (typeof lightbox.showModal === "function") {
      lightbox.showModal();
    }
  }

  if (polaroidPhotoBtn) {
    polaroidPhotoBtn.addEventListener("click", openLightbox);
  }

  if (lightboxClose && lightbox) {
    lightboxClose.addEventListener("click", () => lightbox.close());
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) {
        lightbox.close();
      }
    });
  }

  /* --------------------------------------------------------------------------
     INITIALIZE APP
     -------------------------------------------------------------------------- */
  hydrateConfig();
  renderMemoryPage(0, false);
  updateStageDots(currentSectionId);
  initDustParticles();
})();
