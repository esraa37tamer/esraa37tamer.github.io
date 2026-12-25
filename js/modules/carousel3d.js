/**
 * Interactive 3D Certificate Carousel + Zero-Distraction Reading Mode
 * Supports:
 * - Mouse drag (left/right) & touch swipe with live 3D depth feedback
 * - Keyboard Left/Right Arrow navigation
 * - Infinite circular wrapping for any number of certificates
 * - Dynamic color-matched rotating aura around the center certificate
 * - Click center certificate -> Reading Mode (freezes/hides animations, zoomable)
 */
export function initCertificateCarousel(certificates) {
  const track = document.getElementById("cert-carousel-track");
  const viewport = document.getElementById("cert-carousel-viewport");
  const dotsWrap = document.getElementById("cert-dots");
  const prevBtn = document.getElementById("cert-prev");
  const nextBtn = document.getElementById("cert-next");
  const stageWrapper = document.getElementById("cert-stage-wrapper");

  // Reading Mode Lightbox elements
  const readerModal = document.getElementById("cert-reader-modal");
  const readerImg = document.getElementById("cert-reader-img");
  const readerTitle = document.getElementById("cert-reader-title");
  const readerSub = document.getElementById("cert-reader-sub");
  const zoomInBtn = document.getElementById("cert-zoom-in");
  const zoomOutBtn = document.getElementById("cert-zoom-out");
  const zoomResetBtn = document.getElementById("cert-zoom-reset");
  const closeReaderBtn = document.getElementById("cert-reader-close");

  if (!track || !viewport || !certificates.length) return;

  let activeIndex = 0;
  let dragDeltaX = 0;
  let isDragging = false;
  let startX = 0;
  let startTime = 0;
  let didDragMove = false;
  let zoomLevel = 1;

  const total = certificates.length;

  // Build cards & dots from data
  const cards = certificates.map((cert, idx) => {
    const card = document.createElement("article");
    card.className = "cert-card";
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");
    card.setAttribute("aria-label", `${cert.title} by ${cert.issuer}. Click to inspect.`);
    card.innerHTML = `
      <div class="cert-aura" aria-hidden="true"></div>
      <div class="cert-card-inner">
        <div class="cert-image-box">
          <img src="${cert.image}" alt="${cert.title} - ${cert.issuer}" loading="lazy" />
        </div>
        <div class="cert-meta-bar">
          <div>
            <div class="cert-meta-title">${cert.title}</div>
            <div class="cert-meta-sub">${cert.issuer} • ${cert.date}</div>
          </div>
          <span class="cert-inspect-hint">Inspect ↗</span>
        </div>
      </div>
    `;

    card.addEventListener("click", () => {
      if (didDragMove) return;
      if (idx === activeIndex) {
        openReadingMode(cert);
      } else {
        goTo(idx);
      }
    });

    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        if (idx === activeIndex) openReadingMode(cert);
        else goTo(idx);
      }
    });

    track.appendChild(card);
    return card;
  });

  const dots = certificates.map((cert, idx) => {
    const dot = document.createElement("button");
    dot.className = "carousel-dot";
    dot.type = "button";
    dot.setAttribute("aria-label", `View ${cert.title}`);
    dot.addEventListener("click", () => goTo(idx));
    dotsWrap?.appendChild(dot);
    return dot;
  });

  /**
   * Shortest signed circular distance between index and activeIndex
   */
  function getCircularOffset(idx, centerFloat) {
    let diff = idx - centerFloat;
    while (diff > total / 2) diff -= total;
    while (diff < -total / 2) diff += total;
    return diff;
  }

  function updateAuraColors(cert) {
    const [c1, c2, c3] = cert.glowColors || ["#38bdf8", "#8b5cf6", "#ec4899"];
    const root = document.documentElement;
    root.style.setProperty("--cert-glow-1", c1);
    root.style.setProperty("--cert-glow-2", c2);
    root.style.setProperty("--cert-glow-3", c3);
  }

  function render(dragOffsetCards = 0) {
    const centerFloat = activeIndex - dragOffsetCards;
    const spacingX = window.innerWidth < 640 ? 210 : 320;

    cards.forEach((card, idx) => {
      const offset = getCircularOffset(idx, centerFloat);
      const absOffset = Math.abs(offset);

      const isCenter = !isDragging && Math.round(offset) === 0;
      card.classList.toggle("is-center", isCenter);
      card.classList.toggle("is-dragging", isDragging);

      const translateX = offset * spacingX;
      const translateZ = -absOffset * 175;
      const rotateY = Math.max(-42, Math.min(42, -offset * 24));
      const scale = Math.max(0.68, 1 - absOffset * 0.14);
      const opacity = absOffset > 2.4 ? 0 : Math.max(0.28, 1 - absOffset * 0.34);
      const blurPx = absOffset < 0.35 ? 0 : Math.min(2.5, absOffset * 1.1);

      card.style.transform = `translate3d(${translateX}px, 0, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`;
      card.style.opacity = opacity;
      card.style.zIndex = String(100 - Math.round(absOffset * 10));
      card.style.filter = blurPx > 0 ? `blur(${blurPx}px)` : "none";
      card.style.pointerEvents = absOffset > 2.2 ? "none" : "auto";
    });

    dots.forEach((dot, idx) => {
      dot.classList.toggle("is-active", idx === activeIndex);
    });

    updateAuraColors(certificates[activeIndex]);
  }

  function goTo(index) {
    activeIndex = ((index % total) + total) % total;
    render(0);
  }

  function next() {
    goTo(activeIndex + 1);
  }

  function prev() {
    goTo(activeIndex - 1);
  }

  // Pointer Drag Support (Mouse + Touch)
  let hasPointerCapture = false;

  viewport.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    isDragging = true;
    didDragMove = false;
    hasPointerCapture = false;
    startX = e.clientX;
    dragDeltaX = 0;
    startTime = performance.now();
  });

  viewport.addEventListener("pointermove", (e) => {
    if (!isDragging) return;
    dragDeltaX = e.clientX - startX;
    if (Math.abs(dragDeltaX) > 6) {
      didDragMove = true;
      if (!hasPointerCapture) {
        try {
          viewport.setPointerCapture(e.pointerId);
          hasPointerCapture = true;
        } catch (_) {
          // Ignore if capture is unsupported
        }
      }
    }
    const cardShift = dragDeltaX / 300;
    render(cardShift);
  });

  function endDrag(e) {
    if (!isDragging) return;
    isDragging = false;
    if (hasPointerCapture) {
      try {
        viewport.releasePointerCapture(e.pointerId);
      } catch (_) {
        // Ignore if not captured
      }
      hasPointerCapture = false;
    }

    const elapsed = Math.max(1, performance.now() - startTime);
    const velocity = dragDeltaX / elapsed;
    const threshold = 70;

    if (dragDeltaX < -threshold || velocity < -0.35) {
      next();
    } else if (dragDeltaX > threshold || velocity > 0.35) {
      prev();
    } else {
      render(0);
    }

    setTimeout(() => {
      didDragMove = false;
    }, 60);
  }

  viewport.addEventListener("pointerup", endDrag);
  viewport.addEventListener("pointercancel", endDrag);

  // Button Controls
  prevBtn?.addEventListener("click", prev);
  nextBtn?.addEventListener("click", next);

  // Keyboard Arrow Navigation (Left / Right)
  document.addEventListener("keydown", (e) => {
    if (readerModal?.classList.contains("is-open")) {
      if (e.key === "Escape") closeReadingMode();
      return;
    }

    const rect = stageWrapper?.getBoundingClientRect();
    const inView = rect && rect.top < window.innerHeight && rect.bottom > 0;
    if (!inView && document.activeElement?.closest("#certificates") == null) return;

    if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    }
  });

  // ---------- Reading Mode (Zero-Animation Crisp Lightbox) ----------
  function applyZoom() {
    if (readerImg) {
      readerImg.style.transform = `scale(${zoomLevel})`;
    }
  }

  function openReadingMode(cert) {
    if (!readerModal || !readerImg) return;
    zoomLevel = 1;
    applyZoom();
    readerImg.src = cert.image;
    readerImg.alt = `${cert.title} - ${cert.issuer}`;
    if (readerTitle) readerTitle.textContent = cert.title;
    if (readerSub) readerSub.textContent = `${cert.issuer} • ${cert.date} • ${cert.details}`;

    // Freeze ambient shards while reading
    document.querySelectorAll(".cert-floating-shard").forEach((el) => {
      el.style.opacity = "0";
    });

    readerModal.classList.add("is-open");
    readerModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeReaderBtn?.focus();
  }

  function closeReadingMode() {
    if (!readerModal) return;
    readerModal.classList.remove("is-open");
    readerModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";

    document.querySelectorAll(".cert-floating-shard").forEach((el) => {
      el.style.opacity = "1";
    });
  }

  zoomInBtn?.addEventListener("click", () => {
    zoomLevel = Math.min(2.6, +(zoomLevel + 0.3).toFixed(2));
    applyZoom();
  });

  zoomOutBtn?.addEventListener("click", () => {
    zoomLevel = Math.max(0.7, +(zoomLevel - 0.3).toFixed(2));
    applyZoom();
  });

  zoomResetBtn?.addEventListener("click", () => {
    zoomLevel = 1;
    applyZoom();
  });

  closeReaderBtn?.addEventListener("click", closeReadingMode);

  readerModal?.addEventListener("click", (e) => {
    if (e.target === readerModal) closeReadingMode();
  });

  window.addEventListener("resize", () => render(0));

  render(0);
}
