// Menú móvil
const boton = document.querySelector('.menu-btn');
const nav = document.querySelector('.nav');
if (boton && nav) {
  boton.addEventListener('click', () => {
    const abierto = nav.classList.toggle('abierto');
    boton.setAttribute('aria-expanded', String(abierto));
  });
  nav.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') nav.classList.remove('abierto');
  });
}

// Formulario de contacto.
// PENDIENTE: conectar a un servicio de envío (por ejemplo Formspree).
// Cuando haya uno, pon su URL en el atributo "action" del formulario y
// añade data-conectado="true"; a partir de ahí se enviará de verdad.
const formulario = document.querySelector('#formulario-contacto');
if (formulario) {
  formulario.addEventListener('submit', (e) => {
    if (formulario.dataset.conectado === 'true') return;
    e.preventDefault();
    const aviso = document.querySelector('#aviso-formulario');
    aviso.textContent = 'El formulario todavía no está conectado, así que este mensaje no se ha enviado. De momento, escríbeme por Instagram.';
    aviso.classList.add('visible');
  });
}

// Año del pie
document.querySelectorAll('.anio-actual').forEach((el) => { el.textContent = new Date().getFullYear(); });
