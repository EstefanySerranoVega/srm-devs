/* SRM DEVs — comportamiento común a las 5 páginas
   Incluye: año dinámico, tema claro/oscuro, menú móvil accesible,
   carrusel automovible de servicios en Inicio y validación de contacto. */

const CONTACT_EMAIL = "contacto@srmdevs.com";

/* ==========================================================================
   1. AÑO AUTOMÁTICO DEL PIE DE PÁGINA
   ========================================================================== */
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

/* ==========================================================================
   2. TEMA CLARO / OSCURO PERSISTIDO EN localStorage
   ========================================================================== */
const root = document.documentElement;
const themeBtn = document.getElementById("themeBtn");

try {
  const saved = localStorage.getItem("srm-theme");
  if (saved === "dark") {
    root.classList.add("dark");
  } else if (saved === "light") {
    root.classList.remove("dark");
  }
} catch (e) {}

function syncThemeBtn() {
  if (!themeBtn) return;
  const isDark = root.classList.contains("dark");
  themeBtn.textContent = isDark ? "Claro" : "Oscuro";
  themeBtn.setAttribute("aria-pressed", String(isDark));
}

if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    const isDark = root.classList.toggle("dark");
    try {
      localStorage.setItem("srm-theme", isDark ? "dark" : "light");
    } catch (e) {}
    syncThemeBtn();
  });
  syncThemeBtn();
}

/* ==========================================================================
   3. MENÚ MÓVIL RESPONSIVE Y ACCESIBLE
   ========================================================================== */
const navToggle = document.getElementById("navToggle");
const mobileNav = document.getElementById("mobileNav");

if (navToggle && mobileNav) {
  const setMenu = (open) => {
    mobileNav.classList.toggle("hidden", !open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    navToggle.textContent = open ? "✕" : "☰";
  };

  navToggle.addEventListener("click", () => {
    setMenu(mobileNav.classList.contains("hidden"));
  });

  mobileNav.addEventListener("click", (e) => {
    if (e.target.closest("a")) setMenu(false);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMenu(false);
  });

  window.matchMedia("(min-width: 768px)").addEventListener("change", (e) => {
    if (e.matches) setMenu(false);
  });
}

/* ==========================================================================
   4. CARRUSEL AUTOMOVIBLE DE SERVICIOS (solo en index.html)
   ========================================================================== */
const SRM_SLIDES = [
  {
    tag: "01 / Sitios institucionales",
    title: "Sitios web institucionales",
    desc: "Diseñamos páginas claras y organizadas según lo que tu público necesita saber, con estructura HTML5 semántica y fácil navegación.",
    points: ["Estructura clara por audiencia", "Contenido ordenado", "Accesible y funcional"],
    img: "img/1.jpeg",
    alt: "Diseño de sitio web institucional"
  },
  {
    tag: "02 / Experiencia móvil",
    title: "Diseño y experiencia móvil",
    desc: "Creamos wireframes en Figma para acordar cada sección antes de programar y adaptamos toda la interfaz a celular, tablet y computadora.",
    points: ["Wireframes en Figma", "Diseño adaptable (Tailwind CSS)", "Enfoque mobile-first"],
    img: "img/2.jpeg",
    alt: "Diseño adaptable en Figma y dispositivos móviles"
  },
  {
    tag: "03 / Alcance local",
    title: "Visibilidad y contacto",
    desc: "Preparamos el sitio para que los clientes de Santa Cruz encuentren tu negocio y se comuniquen en un clic por WhatsApp o correo.",
    points: ["SEO básico estructurado", "Ubicación en Google Maps", "Acceso directo a WhatsApp"],
    img: "img/3.jpeg",
    alt: "Visibilidad local y canales de contacto directo"
  },
  {
    tag: "04 / Control de calidad",
    title: "Calidad y publicación",
    desc: "Validamos el código bajo estándares W3C, realizamos pruebas en distintos dispositivos y dejamos el sitio publicado en línea.",
    points: ["Validación W3C", "Pruebas QA en dispositivos", "Despliegue continuo"],
    img: "img/4.jpeg",
    alt: "Pruebas de calidad y publicación web"
  }
];

const srmCarousel = document.getElementById("srmCarousel");
const srmTabs = document.querySelectorAll(".srm-tab");
const srmPauseBtn = document.getElementById("srmPause");

if (srmCarousel && srmTabs.length > 0) {
  const SLIDE_MS = 5000;
  let current = 0;
  let paused = false;
  let timer = null;

  function renderSrmSlide(index) {
    current = (index + SRM_SLIDES.length) % SRM_SLIDES.length;
    const slide = SRM_SLIDES[current];

    document.getElementById("srmSlideTag").textContent = slide.tag;
    document.getElementById("srmSlideCount").textContent = `${current + 1} / ${SRM_SLIDES.length}`;
    document.getElementById("srmSlideTitle").textContent = slide.title;
    document.getElementById("srmSlideDesc").textContent = slide.desc;

    const imgEl = document.getElementById("srmSlideImg");
    imgEl.src = slide.img;
    imgEl.alt = slide.alt;

    const listEl = document.getElementById("srmSlidePoints");
    listEl.replaceChildren();
    slide.points.forEach((pt) => {
      const li = document.createElement("li");
      li.className = "flex items-center gap-2";
      li.textContent = "— " + pt;
      listEl.appendChild(li);
    });

    srmTabs.forEach((tab, i) => {
      const bar = tab.querySelector(".srm-bar");
      bar.classList.remove("progress-fill");
      bar.style.transform = i === current ? "" : "scaleX(0)";
      tab.classList.toggle("bg-platinum/65", i === current);
      tab.classList.toggle("dark:bg-navy-card", i === current);
      if (i === current) {
        void bar.offsetWidth;
        bar.classList.add("progress-fill");
      }
    });

    restartSrmTimer();
  }

  function restartSrmTimer() {
    clearInterval(timer);
    if (!paused) {
      timer = setInterval(() => renderSrmSlide(current + 1), SLIDE_MS);
    }
  }

  document.getElementById("srmPrev").addEventListener("click", () => renderSrmSlide(current - 1));
  document.getElementById("srmNext").addEventListener("click", () => renderSrmSlide(current + 1));

  srmTabs.forEach((tab) => {
    tab.addEventListener("click", () => renderSrmSlide(Number(tab.dataset.slide)));
  });

  if (srmPauseBtn) {
    srmPauseBtn.addEventListener("click", () => {
      paused = !paused;
      srmCarousel.classList.toggle("carousel-paused", paused);
      srmPauseBtn.textContent = paused ? "Reanudar" : "Pausar";
      restartSrmTimer();
    });
  }

  srmCarousel.addEventListener("mouseenter", () => {
    if (!paused) {
      srmCarousel.classList.add("carousel-paused");
      clearInterval(timer);
    }
  });

  srmCarousel.addEventListener("mouseleave", () => {
    if (!paused) {
      srmCarousel.classList.remove("carousel-paused");
      restartSrmTimer();
    }
  });

  let touchStartX = 0;
  srmCarousel.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  srmCarousel.addEventListener("touchend", (e) => {
    const diff = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(diff) > 45) {
      renderSrmSlide(diff < 0 ? current + 1 : current - 1);
    }
  }, { passive: true });

  renderSrmSlide(0);
}

/* ==========================================================================
   5. VALIDACIÓN ACCESIBLE DEL FORMULARIO DE CONTACTO (solo en contacto.html)
   ========================================================================== */
const form = document.getElementById("contactForm");

if (form) {
  const status = document.getElementById("formStatus");
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const rules = {
    nombre: (v) => (v.length < 2 ? "Escribe tu nombre." : ""),
    correo: (v) => {
      if (!v) return "Escribe tu correo electrónico.";
      return emailRe.test(v) ? "" : "Revisa el formato del correo (ejemplo: nombre@dominio.com).";
    },
    mensaje: (v) => (v.length < 10 ? "Cuéntanos qué necesitas (mínimo 10 caracteres)." : "")
  };

  const showError = (input, message) => {
    const field = input.closest(".form__field");
    const error = field.querySelector(".form__error");
    field.classList.toggle("has-error", Boolean(message));
    input.setAttribute("aria-invalid", message ? "true" : "false");
    if (message) {
      const id = input.id + "-error";
      error.id = id;
      input.setAttribute("aria-describedby", id);
    } else {
      input.removeAttribute("aria-describedby");
    }
    error.textContent = message;
  };

  const validate = (input) => {
    const rule = rules[input.name];
    const message = rule ? rule(input.value.trim()) : "";
    showError(input, message);
    return !message;
  };

  form.querySelectorAll("input, textarea").forEach((input) => {
    input.addEventListener("blur", () => validate(input));
    input.addEventListener("input", () => {
      if (input.closest(".form__field").classList.contains("has-error")) validate(input);
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    status.textContent = "";

    const inputs = [...form.querySelectorAll("input, textarea")];
    const results = inputs.map(validate);
    const firstInvalid = inputs[results.indexOf(false)];

    if (firstInvalid) {
      firstInvalid.focus();
      status.textContent = "Revisa los campos marcados.";
      return;
    }

    const data = new FormData(form);
    const organizacion = (data.get("organizacion") || "").toString().trim();
    const cuerpo =
      "Nombre: " + data.get("nombre").toString().trim() + "\n" +
      "Correo: " + data.get("correo").toString().trim() + "\n" +
      (organizacion ? "Negocio o institución: " + organizacion + "\n" : "") +
      "\n" + data.get("mensaje").toString().trim();

    const asunto = "Consulta desde el sitio de SRM DEVs";
    window.location.href =
      "mailto:" + CONTACT_EMAIL +
      "?subject=" + encodeURIComponent(asunto) +
      "&body=" + encodeURIComponent(cuerpo);

    status.textContent = "Se abrirá tu aplicación de correo con el mensaje listo para enviar.";
    form.reset();
  });
}
