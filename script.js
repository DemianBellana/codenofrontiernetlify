// === CONFIGURÁ ACÁ TU NÚMERO DE WHATSAPP ===
// Formato: código de país + código de área + número, sin +, sin espacios, sin guiones.
// Ejemplo Buenos Aires: 5491122334455
const WHATSAPP_NUMBER = "5491128933793";
const WHATSAPP_MESSAGE = "Hola! Quiero hacer una consulta sobre desarrollo web.";

const wspUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

const wspLink = document.getElementById("wspLink");
const wspFloat = document.getElementById("wspFloat");
if (wspLink) wspLink.href = wspUrl;
if (wspFloat) wspFloat.href = wspUrl;

// Mensajes personalizados para los planes de la sección Precios
const msgPlanWeb = "Hola! Quiero consultar por el plan: Sitio web";
const msgPlanAnim = "Hola! Quiero consultar por el plan: Sitio + animaciones";

const btnPlanWeb = document.getElementById("btnPlanWeb");
const btnPlanAnim = document.getElementById("btnPlanAnim");

if (btnPlanWeb) {
  btnPlanWeb.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msgPlanWeb)}`;
}
if (btnPlanAnim) {
  btnPlanAnim.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msgPlanAnim)}`;
}

const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Menú mobile simple con drawer y accesibilidad
const navbar = document.getElementById("navbar");
const burger = document.getElementById("navBurger");
const navLinks = document.getElementById("navLinks");

function setMenuOpen(isOpen) {
  if (!burger || !navLinks) return;
  navLinks.classList.toggle("active", isOpen);
  document.body.classList.toggle("menu-open", isOpen);
  burger.textContent = isOpen ? "✕" : "☰";
  burger.setAttribute("aria-expanded", String(isOpen));
  burger.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
}

if (burger && navLinks) {
  burger.addEventListener("click", () => {
    setMenuOpen(!navLinks.classList.contains("active"));
  });

  // Cerrar el menú al hacer click en cualquier enlace
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  // Cerrar con Escape
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navLinks.classList.contains("active")) {
      setMenuOpen(false);
      burger.focus();
    }
  });

  // Cerrar si se agranda el viewport a desktop
  window.addEventListener("resize", () => {
    if (window.innerWidth > 860 && navLinks.classList.contains("active")) {
      setMenuOpen(false);
    }
  });
}

// Toggle de redes sociales en mobile
const socialToggle = document.getElementById("socialToggle");
const socialGroup = document.getElementById("socialGroup");

function setSocialOpen(isOpen) {
  if (!socialToggle || !socialGroup) return;
  socialGroup.classList.toggle("active", isOpen);
  socialToggle.setAttribute("aria-expanded", String(isOpen));
}

if (socialToggle && socialGroup) {
  socialToggle.addEventListener("click", () => {
    setSocialOpen(!socialGroup.classList.contains("active"));
  });

  document.addEventListener("click", (event) => {
    if (socialGroup.classList.contains("active") && !socialGroup.contains(event.target)) {
      setSocialOpen(false);
    }
  });
}

// Navbar elevado + mostrar/ocultar redes flotantes + frenar flotantes antes del footer
const serviciosSec = document.getElementById("servicios");
const footerEl = document.querySelector("footer");
const navAnchors = Array.from(document.querySelectorAll('.nav-links a[href^="#"]:not(.nav-link-cta)'));

function handleScroll() {
  if (navbar) {
    navbar.classList.toggle("scrolled", window.scrollY > 12);
  }

  if (serviciosSec && socialGroup) {
    // Se muestra cuando se supera la mitad de la sección de servicios
    const triggerPoint = serviciosSec.offsetTop + serviciosSec.offsetHeight / 2;

    if (window.scrollY >= triggerPoint) {
      socialGroup.classList.add("show");
    } else {
      socialGroup.classList.remove("show");
      setSocialOpen(false);
    }
  }

  if (footerEl) {
    const footerOverlap = Math.max(0, window.innerHeight - footerEl.getBoundingClientRect().top);
    document.documentElement.style.setProperty("--float-bottom-offset", `${Math.ceil(footerOverlap)}px`);
  }

  if (window.scrollY < 160 && navAnchors.length) {
    navAnchors.forEach((a) => a.classList.remove("active"));
  }
}

window.addEventListener("scroll", handleScroll, { passive: true });
window.addEventListener("resize", handleScroll);
handleScroll();

// Indicador activo en navegación según sección visible
if ("IntersectionObserver" in window && navAnchors.length) {
  const sections = navAnchors
    .map((anchor) => document.querySelector(anchor.getAttribute("href")))
    .filter(Boolean);

  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = `#${entry.target.id}`;
        navAnchors.forEach((a) => {
          a.classList.toggle("active", a.getAttribute("href") === id);
        });
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );

  sections.forEach((sec) => navObserver.observe(sec));
}

// Micro-animación suave al entrar en viewport (progresiva y respetando reduced-motion)
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!prefersReducedMotion && "IntersectionObserver" in window) {
  const revealTargets = document.querySelectorAll(
    "main section .eyebrow, main section h2, .precios-sub, .card, .project-card, .tech-marquee, .price-card, .contacto"
  );

  if (revealTargets.length) {
    document.documentElement.classList.add("js-reveal");

    revealTargets.forEach((el) => {
      el.classList.add("reveal");

      // Pequeño escalonado dentro de grillas
      const gridParent = el.closest(".grid");
      if (gridParent) {
        const siblings = Array.from(gridParent.children);
        const item = el.closest(".project-card-link") || el;
        const idx = siblings.indexOf(item);
        if (idx > 0) {
          el.style.setProperty("--reveal-delay", `${Math.min(idx * 80, 200)}ms`);
        }
      }
    });

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          el.classList.add("is-visible");
          observer.unobserve(el);

          const cleanup = () => {
            el.classList.remove("reveal", "is-visible");
            el.style.removeProperty("--reveal-delay");
          };
          el.addEventListener("transitionend", cleanup, { once: true });
          window.setTimeout(cleanup, 950);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealTargets.forEach((el) => revealObserver.observe(el));
  }
}

// Carruseles horizontales en mobile (deslizar + flechas + indicadores)
function initMobileCarousel(carousel) {
  const track = carousel.querySelector(".carousel-track");
  const prevBtn = carousel.querySelector("[data-carousel-prev]");
  const nextBtn = carousel.querySelector("[data-carousel-next]");
  const dotsContainer = carousel.querySelector("[data-carousel-dots]");
  if (!track || !prevBtn || !nextBtn || !dotsContainer) return;

  const slides = Array.from(track.children);
  if (slides.length <= 1) return;

  const itemLabel = carousel.dataset.carouselItem || "elemento";

  const dots = slides.map((_, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "carousel-dot";
    dot.setAttribute("aria-label", `Ir al ${itemLabel} ${index + 1}`);
    dot.addEventListener("click", () => goToSlide(index));
    dotsContainer.appendChild(dot);
    return dot;
  });

  function getActiveIndex() {
    const currentScroll = track.scrollLeft;
    let closestIndex = 0;
    let minDistance = Infinity;

    slides.forEach((slide, index) => {
      const distance = Math.abs(currentScroll - slide.offsetLeft);
      if (distance < minDistance) {
        minDistance = distance;
        closestIndex = index;
      }
    });

    return closestIndex;
  }

  function updateControls() {
    const activeIndex = getActiveIndex();
    prevBtn.disabled = activeIndex === 0;
    nextBtn.disabled = activeIndex === slides.length - 1;

    dots.forEach((dot, index) => {
      const isActive = index === activeIndex;
      dot.classList.toggle("is-active", isActive);
      if (isActive) {
        dot.setAttribute("aria-current", "true");
      } else {
        dot.removeAttribute("aria-current");
      }
    });
  }

  function goToSlide(index) {
    const targetIndex = Math.max(0, Math.min(slides.length - 1, index));
    track.scrollTo({
      left: slides[targetIndex].offsetLeft,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  }

  prevBtn.addEventListener("click", () => goToSlide(getActiveIndex() - 1));
  nextBtn.addEventListener("click", () => goToSlide(getActiveIndex() + 1));

  // Arrastre con puntero (mouse/desktop mobile preview) sin interferir con el scroll táctil nativo
  let isPointerDown = false;
  let hasDragged = false;
  let dragStartX = 0;
  let dragStartScroll = 0;
  let dragStartIndex = 0;
  let suppressClick = false;

  track.addEventListener("dragstart", (event) => {
    if (track.scrollWidth > track.clientWidth + 1) {
      event.preventDefault();
    }
  });

  track.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    if (track.scrollWidth <= track.clientWidth + 1) return;

    isPointerDown = true;
    hasDragged = false;
    dragStartX = event.clientX;
    dragStartScroll = track.scrollLeft;
    dragStartIndex = getActiveIndex();
  });

  window.addEventListener("pointermove", (event) => {
    if (!isPointerDown) return;
    const dx = event.clientX - dragStartX;

    if (!hasDragged && Math.abs(dx) > 6) {
      hasDragged = true;
      track.classList.add("is-dragging");
    }

    if (hasDragged) {
      track.scrollLeft = dragStartScroll - dx;
    }
  });

  function endPointerDrag(event) {
    if (!isPointerDown) return;
    isPointerDown = false;

    if (!hasDragged) return;

    track.classList.remove("is-dragging");
    const dx = event.clientX - dragStartX;
    const threshold = 45;

    if (dx <= -threshold) {
      goToSlide(dragStartIndex + 1);
    } else if (dx >= threshold) {
      goToSlide(dragStartIndex - 1);
    } else {
      goToSlide(dragStartIndex);
    }

    suppressClick = true;
    window.setTimeout(() => {
      suppressClick = false;
    }, 50);
  }

  window.addEventListener("pointerup", endPointerDrag);
  window.addEventListener("pointercancel", endPointerDrag);

  track.addEventListener(
    "click",
    (event) => {
      if (suppressClick) {
        event.preventDefault();
        event.stopPropagation();
      }
    },
    true
  );

  let scrollRaf = 0;
  track.addEventListener(
    "scroll",
    () => {
      if (scrollRaf) return;
      scrollRaf = window.requestAnimationFrame(() => {
        scrollRaf = 0;
        updateControls();
      });
    },
    { passive: true }
  );

  window.addEventListener("resize", updateControls);
  updateControls();
}

document.querySelectorAll("[data-carousel]").forEach(initMobileCarousel);

// Botón flotante Share (WhatsApp, redes sociales, copiar link y share nativo)
const shareGroup = document.getElementById("shareGroup");
const shareToggle = document.getElementById("shareToggle");
const shareWsp = document.getElementById("shareWsp");
const shareFb = document.getElementById("shareFb");
const shareLn = document.getElementById("shareLn");
const shareX = document.getElementById("shareX");
const shareCopy = document.getElementById("shareCopy");
const shareCopyLabel = document.getElementById("shareCopyLabel");
const shareNative = document.getElementById("shareNative");

if (shareGroup && shareToggle) {
  const CANONICAL_URL = "https://www.codenofrontier.com/";
  const SHARE_URL = window.location.protocol.startsWith("http")
    ? window.location.href
    : CANONICAL_URL;
  const SHARE_TITLE = "CodeNoFrontier — Desarrollo Web a medida";
  const SHARE_TEXT = "Mirá CodeNoFrontier — Desarrollo web a medida, sitios rápidos y con diseño propio:";

  if (shareWsp) {
    shareWsp.href = `https://wa.me/?text=${encodeURIComponent(`${SHARE_TEXT} ${SHARE_URL}`)}`;
  }
  if (shareFb) {
    shareFb.href = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(SHARE_URL)}`;
  }
  if (shareLn) {
    shareLn.href = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(SHARE_URL)}`;
  }
  if (shareX) {
    shareX.href = `https://twitter.com/intent/tweet?text=${encodeURIComponent(SHARE_TEXT)}&url=${encodeURIComponent(SHARE_URL)}`;
  }

  function setShareOpen(isOpen) {
    shareGroup.classList.toggle("active", isOpen);
    shareToggle.setAttribute("aria-expanded", String(isOpen));
  }

  shareToggle.addEventListener("click", () => {
    setShareOpen(!shareGroup.classList.contains("active"));
  });

  shareGroup.querySelectorAll("a.share-item").forEach((link) => {
    link.addEventListener("click", () => setShareOpen(false));
  });

  document.addEventListener("click", (event) => {
    if (shareGroup.classList.contains("active") && !shareGroup.contains(event.target)) {
      setShareOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && shareGroup.classList.contains("active")) {
      setShareOpen(false);
      shareToggle.focus();
    }
  });

  if (shareCopy && shareCopyLabel) {
    let copyTimer = 0;

    shareCopy.addEventListener("click", async () => {
      let copied = false;

      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(SHARE_URL);
          copied = true;
        } catch {
          copied = false;
        }
      }

      if (!copied) {
        const tempInput = document.createElement("textarea");
        tempInput.value = SHARE_URL;
        tempInput.setAttribute("readonly", "");
        tempInput.style.position = "fixed";
        tempInput.style.opacity = "0";
        document.body.appendChild(tempInput);
        tempInput.select();
        try {
          copied = document.execCommand("copy");
        } catch {
          copied = false;
        }
        document.body.removeChild(tempInput);
      }

      if (copied) {
        shareCopy.classList.add("copied");
        shareCopyLabel.textContent = "¡Link copiado!";
        window.clearTimeout(copyTimer);
        copyTimer = window.setTimeout(() => {
          shareCopy.classList.remove("copied");
          shareCopyLabel.textContent = "Copiar link";
        }, 2000);
      }
    });
  }

  if (shareNative && typeof navigator.share === "function") {
    shareNative.hidden = false;
    shareNative.addEventListener("click", async () => {
      try {
        await navigator.share({
          title: SHARE_TITLE,
          text: SHARE_TEXT,
          url: SHARE_URL,
        });
        setShareOpen(false);
      } catch {
        // Usuario canceló el diálogo nativo
      }
    });
  }
}

// Botón copiar del widget Terminal en el hero
const heroTermCopy = document.getElementById("heroTermCopy");
if (heroTermCopy) {
  heroTermCopy.addEventListener("click", () => {
    const cmdText = "npx create-react-app@latest";
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(cmdText).catch(() => {});
    }
  });
}

// Ruleta flotante (1 en 1000 web gratis) + modal con Flip Card Uiverse
const wheelTrigger = document.getElementById("wheelTrigger");
const wheelModal = document.getElementById("wheelModal");
const wheelClose = document.getElementById("wheelClose");
const wheelStage = document.getElementById("wheelStage");
const wheelSpinner = document.getElementById("wheelSpinner");
const wheelSpinBtn = document.getElementById("wheelSpinBtn");
const wheelResult = document.getElementById("wheelResult");
const wheelFlipCard = document.getElementById("wheelFlipCard");
const wheelResultTitle = document.getElementById("wheelResultTitle");
const wheelResultDesc = document.getElementById("wheelResultDesc");
const wheelResultCode = document.getElementById("wheelResultCode");
const wheelResultWsp = document.getElementById("wheelResultWsp");
const wheelResultNote = document.getElementById("wheelResultNote");

if (wheelTrigger && wheelModal && wheelSpinner && wheelSpinBtn && wheelResult && wheelFlipCard) {
  const WHEEL_STORAGE_KEY = "cnf_wheel_result_v1";
  const WHEEL_SLICES = [
    { label: "WEB GRATIS", fill: "#ff7f50", textColor: "#ffffff" },
    { label: "CASI", fill: "#24233b", textColor: "#d6d9f5" },
    { label: "SEGUÍ", fill: "#353264", textColor: "#d6d9f5" },
    { label: "CASI", fill: "#24233b", textColor: "#d6d9f5" },
    { label: "SEGUÍ", fill: "#353264", textColor: "#d6d9f5" },
    { label: "CASI", fill: "#24233b", textColor: "#d6d9f5" },
    { label: "SEGUÍ", fill: "#353264", textColor: "#d6d9f5" },
    { label: "CASI", fill: "#24233b", textColor: "#d6d9f5" },
  ];

  function buildWheelSvg() {
    const svgNs = "http://www.w3.org/2000/svg";
    const cx = 120;
    const cy = 120;
    const r = 116;
    const sliceDeg = 360 / WHEEL_SLICES.length;

    WHEEL_SLICES.forEach((slice, idx) => {
      const centerDeg = -90 + idx * sliceDeg;
      const startRad = ((centerDeg - sliceDeg / 2) * Math.PI) / 180;
      const endRad = ((centerDeg + sliceDeg / 2) * Math.PI) / 180;
      const x1 = cx + r * Math.cos(startRad);
      const y1 = cy + r * Math.sin(startRad);
      const x2 = cx + r * Math.cos(endRad);
      const y2 = cy + r * Math.sin(endRad);

      const path = document.createElementNS(svgNs, "path");
      path.setAttribute("d", `M ${cx} ${cy} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 0 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z`);
      path.setAttribute("fill", slice.fill);
      path.setAttribute("stroke", "rgba(255,255,255,0.16)");
      path.setAttribute("stroke-width", "1");
      wheelSpinner.appendChild(path);

      const textRad = (centerDeg * Math.PI) / 180;
      const tr = idx === 0 ? 74 : 78;
      const tx = cx + tr * Math.cos(textRad);
      const ty = cy + tr * Math.sin(textRad);

      const text = document.createElementNS(svgNs, "text");
      text.setAttribute("x", tx.toFixed(2));
      text.setAttribute("y", ty.toFixed(2));
      text.setAttribute("fill", slice.textColor);
      text.setAttribute("font-family", "Plus Jakarta Sans, sans-serif");
      text.setAttribute("font-size", idx === 0 ? "9.5" : "10");
      text.setAttribute("font-weight", "800");
      text.setAttribute("text-anchor", "middle");
      text.setAttribute("dominant-baseline", "middle");
      text.setAttribute("transform", `rotate(${(centerDeg + 90).toFixed(2)} ${tx.toFixed(2)} ${ty.toFixed(2)})`);
      text.textContent = slice.label;
      wheelSpinner.appendChild(text);
    });
  }

  function loadSavedResult() {
    try {
      const raw = window.localStorage.getItem(WHEEL_STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && parsed.played ? parsed : null;
    } catch {
      return null;
    }
  }

  function saveResult(data) {
    try {
      window.localStorage.setItem(WHEEL_STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignorar si localStorage no está disponible
    }
  }

  const WHEEL_WIN_ODDS = 1000;

  function rollWinner() {
    if (window.crypto && typeof window.crypto.getRandomValues === "function") {
      const buf = new Uint32Array(1);
      window.crypto.getRandomValues(buf);
      return buf[0] % WHEEL_WIN_ODDS === 0;
    }
    return Math.floor(Math.random() * WHEEL_WIN_ODDS) === 0;
  }

  function generateWinCode() {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let code = "CNF-";
    for (let i = 0; i < 4; i += 1) {
      code += chars[Math.floor(Math.random() * chars.length)];
    }
    return code;
  }

  function renderResultCard(data, autoFlipDelay) {
    if (wheelStage) wheelStage.hidden = true;
    wheelResult.hidden = false;

    if (data.won) {
      if (wheelResultTitle) wheelResultTitle.textContent = "¡GANASTE!";
      if (wheelResultDesc) {
        wheelResultDesc.textContent = "¡Te ganaste 1 WEB GRATIS! Tocá abajo para reclamar tu premio por WhatsApp.";
      }
      if (wheelResultCode) {
        wheelResultCode.textContent = data.code || "CNF-WEB";
        wheelResultCode.hidden = false;
      }
      if (wheelResultWsp) {
        const winMsg = `GANE UNA WEB!!! 🎉 Código: ${data.code || "CNF-WEB"}`;
        wheelResultWsp.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(winMsg)}`;
        wheelResultWsp.textContent = "Enviar: GANE UNA WEB!!!";
      }
      if (wheelResultNote) {
        wheelResultNote.textContent = "Guardamos tu premio en este navegador para que no lo pierdas.";
      }
    } else {
      if (wheelResultTitle) wheelResultTitle.textContent = "¡CASI!";
      if (wheelResultDesc) {
        wheelResultDesc.textContent = "Esta vez no salió la web gratis. ¡Igual podemos armarte un presupuesto a medida!";
      }
      if (wheelResultCode) {
        wheelResultCode.hidden = true;
      }
      if (wheelResultWsp) {
        const loseMsg = "Hola! Probé suerte en la ruleta y quiero consultar por un sitio web.";
        wheelResultWsp.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(loseMsg)}`;
        wheelResultWsp.textContent = "Consultar por WhatsApp";
      }
      if (wheelResultNote) {
        wheelResultNote.textContent = "Ya usaste tu giro disponible en este navegador.";
      }
    }

    if (autoFlipDelay > 0) {
      wheelFlipCard.classList.remove("is-flipped");
      window.setTimeout(() => {
        wheelFlipCard.classList.add("is-flipped");
      }, autoFlipDelay);
    } else {
      wheelFlipCard.classList.add("is-flipped");
    }
  }

  function setWheelModalOpen(isOpen) {
    wheelModal.classList.toggle("active", isOpen);
    wheelModal.setAttribute("aria-hidden", String(!isOpen));
    document.body.classList.toggle("menu-open", isOpen);

    if (isOpen) {
      const saved = loadSavedResult();
      if (saved) {
        renderResultCard(saved, 0);
      } else {
        if (wheelStage) wheelStage.hidden = false;
        wheelResult.hidden = true;
      }
    }
  }

  buildWheelSvg();

  let isSpinning = false;

  wheelTrigger.addEventListener("click", () => setWheelModalOpen(true));
  if (wheelClose) {
    wheelClose.addEventListener("click", () => setWheelModalOpen(false));
  }

  wheelModal.addEventListener("click", (event) => {
    if (event.target === wheelModal && !isSpinning) {
      setWheelModalOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && wheelModal.classList.contains("active") && !isSpinning) {
      setWheelModalOpen(false);
      wheelTrigger.focus();
    }
  });

  wheelFlipCard.addEventListener("click", (event) => {
    if (event.target.closest("a")) return;
    wheelFlipCard.classList.toggle("is-flipped");
  });

  wheelFlipCard.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      wheelFlipCard.classList.toggle("is-flipped");
    }
  });

  wheelSpinBtn.addEventListener("click", () => {
    if (isSpinning) return;
    const saved = loadSavedResult();
    if (saved) {
      renderResultCard(saved, 0);
      return;
    }

    isSpinning = true;
    wheelSpinBtn.disabled = true;
    wheelSpinBtn.textContent = "Girando...";

    const won = rollWinner();
    const targetSlice = won ? 0 : 1 + Math.floor(Math.random() * (WHEEL_SLICES.length - 1));
    const sliceDeg = 360 / WHEEL_SLICES.length;
    const baseAngle = (360 - targetSlice * sliceDeg) % 360;
    const jitter = Math.round((Math.random() - 0.5) * 24);
    const finalRotation = 6 * 360 + baseAngle + jitter;

    const resultData = {
      played: true,
      won,
      code: won ? generateWinCode() : "",
    };
    saveResult(resultData);

    wheelSpinner.style.transform = `rotate(${finalRotation}deg)`;

    const spinDuration = prefersReducedMotion ? 250 : 4350;
    window.setTimeout(() => {
      isSpinning = false;
      wheelSpinBtn.disabled = false;
      wheelSpinBtn.textContent = "Girar ruleta";
      renderResultCard(resultData, prefersReducedMotion ? 0 : 550);
    }, spinDuration);
  });
}
