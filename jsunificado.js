const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');


window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});


hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('open');
});

document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
  });
});


const fadeSections = document.querySelectorAll('.fade-in-section');

const observerOptions = {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
};

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      sectionObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

fadeSections.forEach(section => {
  sectionObserver.observe(section);
});


const serviceCards = document.querySelectorAll('.service-card');

serviceCards.forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.transition = 'transform 0.35s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.35s ease';
  });

  card.addEventListener('mouseleave', () => {
    card.style.transition = 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.4s ease';
  });
});


document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});


const visionImages = document.querySelectorAll('.vision-img-left img, .vision-img-center img, .vision-img-right img');

const imgObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'scale(1)';
      }, i * 120);
      imgObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

visionImages.forEach(img => {
  img.style.opacity = '0';
  img.style.transform = 'scale(0.96)';
  img.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  imgObserver.observe(img);
});

// -----------------------------------------------
// 1. CURSOR PERSONALIZADO
//    Mueve el punto y el anillo con el mouse
// -----------------------------------------------
const cursor         = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursorFollower');

let mouseX = 0, mouseY = 0;   // posición real del mouse
let follX  = 0, follY  = 0;   // posición suavizada del anillo

// Actualiza la posición del cursor puntual inmediatamente
document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top  = mouseY + 'px';
});

// El anillo sigue con una leve inercia (animación de persecución)
function animateFollower() {
  follX += (mouseX - follX) * 0.12;
  follY += (mouseY - follY) * 0.12;
  cursorFollower.style.left = follX + 'px';
  cursorFollower.style.top  = follY + 'px';
  requestAnimationFrame(animateFollower);
}
animateFollower();

// Al pasar sobre un enlace o botón, agranda el anillo
const interactives = document.querySelectorAll('a, button, .cat-card, .kit-card, .faq-q');
interactives.forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursorFollower.style.width   = '54px';
    cursorFollower.style.height  = '54px';
    cursorFollower.style.opacity = '0.6';
  });
  el.addEventListener('mouseleave', () => {
    cursorFollower.style.width   = '32px';
    cursorFollower.style.height  = '32px';
    cursorFollower.style.opacity = '1';
  });
});

// -----------------------------------------------
// 7. FORMULARIO DE CONTACTO — validación y envío simulado
// -----------------------------------------------
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault(); // evitar recarga de página

  const nombre  = contactForm.nombre.value.trim();
  const email   = contactForm.email.value.trim();
  const mensaje = contactForm.mensaje.value.trim();

  // Validación básica de campos
  if (!nombre || !email || !mensaje) {
    shakeForm(contactForm);  // efecto de sacudida si faltan campos
    return;
  }

  // Validar formato de email con regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    shakeForm(contactForm.email);
    contactForm.email.focus();
    return;
  }

  // Simular envío: mostrar estado de carga en el botón
  const btn = contactForm.querySelector('button[type="submit"]');
  btn.disabled    = true;
  btn.textContent = '⏳ Enviando...';

  // Simular respuesta del servidor después de 1.5s
  setTimeout(() => {
    formSuccess.classList.add('visible');
    contactForm.reset();
    btn.disabled    = false;
    btn.innerHTML   = '<i class="ph ph-paper-plane-tilt"></i> Enviar mensaje';

    // Ocultar el mensaje de éxito después de 5s
    setTimeout(() => formSuccess.classList.remove('visible'), 5000);
  }, 1500);
});

// Función auxiliar: sacudir elemento con error
function shakeForm(el) {
  el.style.animation = 'none';
  el.style.borderColor = '#ff6b6b';
  setTimeout(() => { el.style.borderColor = ''; }, 2000);

  // Insertar keyframe de sacudida dinámicamente
  el.animate([
    { transform: 'translateX(0)' },
    { transform: 'translateX(-8px)' },
    { transform: 'translateX(8px)' },
    { transform: 'translateX(-6px)' },
    { transform: 'translateX(6px)' },
    { transform: 'translateX(0)' }
  ], { duration: 400, easing: 'ease-out' });
}

// -----------------------------------------------
// 6. ACORDEÓN DE PREGUNTAS FRECUENTES
// -----------------------------------------------
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
  const btn = item.querySelector('.faq-q');
  btn.addEventListener('click', () => {
    const isOpen = item.classList.contains('open');

    // Cerrar todos los demás antes de abrir el actual
    faqItems.forEach(i => {
      i.classList.remove('open');
      i.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
    });

    if (!isOpen) {
      item.classList.add('open');
      btn.setAttribute('aria-expanded', 'true');
    }
  });
});

  