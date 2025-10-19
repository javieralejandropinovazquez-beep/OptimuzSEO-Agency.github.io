// ===== FAQ: Solo una abierta a la vez =====
const details = document.querySelectorAll("details");
details.forEach(d => {
  d.addEventListener("toggle", () => {
    if (d.open) {
      details.forEach(other => {
        if (other !== d && other.open) other.open = false;
      });
    }
  });
});

// ===== Smooth scroll para enlaces internos =====
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute("href"));
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 60,
        behavior: "smooth"
      });
    }
  });
});

// ===== FORMULARIO: Validación simple + feedback =====
const form = document.getElementById('contactForm');
const formMsg = document.getElementById('formMsg');

if (form) {
  form.addEventListener('submit', function(e) {
    // Validación HTML5 ya aplicada (required). Aquí damos feedback adicional.
    if (!form.checkValidity()) {
      e.preventDefault();
      formMsg.textContent = "Por favor completa todos los campos obligatorios.";
      formMsg.style.color = "#b52828";
      return;
    }

    // Si usas mailto: el navegador abrirá el cliente de correo.
    // Puedes cambiar esto por un fetch() a tu API si prefieres envío backend.
    formMsg.textContent = "Enviando mensaje...";
    formMsg.style.color = "#0b6b2e";

    // Si quieres evitar el mailto y usar AJAX, reemplaza esto por tu endpoint.
    // Dejamos que el formulario continúe con su acción por defecto (mailto).
    setTimeout(() => {
      formMsg.textContent = "Mensaje enviado. Te responderemos pronto.";
    }, 900);
  });
}