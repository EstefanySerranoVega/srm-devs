/* SRM DEVs — comportamiento común a todas las páginas */

// Correo al que se envía el formulario de contacto (cámbialo por el real cuando lo tengan).
const CONTACT_EMAIL = "contacto@srmdevs.com";

/* ---------- Año del pie de página ---------- */
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ---------- Menú móvil ---------- */
const navToggle = document.getElementById("navToggle");
const nav = document.getElementById("nav");

if (navToggle && nav) {
  const setMenu = (open) => {
    nav.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  };

  navToggle.addEventListener("click", () => {
    setMenu(!nav.classList.contains("is-open"));
  });

  // Se cierra al elegir un enlace, con Escape o al pasar a pantalla ancha
  nav.addEventListener("click", (e) => {
    if (e.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMenu(false);
  });
  window.matchMedia("(min-width: 781px)").addEventListener("change", (e) => {
    if (e.matches) setMenu(false);
  });
}

/* ---------- Formulario de contacto ---------- */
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

  // Validación al salir de cada campo y al corregir un error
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

    // El sitio es estático: se prepara el correo y se abre la aplicación de correo del visitante.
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
