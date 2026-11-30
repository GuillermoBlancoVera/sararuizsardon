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

// Banner tipo vídeo: cambia de foto cada pocos segundos
const banner = document.querySelector('#banner');
if (banner) {
  const diapos = [...banner.querySelectorAll('.diapo')];
  const puntos = banner.querySelector('.puntos');
  let actual = 0;
  let temporizador;
  const mostrar = (i) => {
    actual = (i + diapos.length) % diapos.length;
    diapos.forEach((d, n) => d.classList.toggle('activa', n === actual));
    [...puntos.children].forEach((p, n) => p.setAttribute('aria-current', String(n === actual)));
    const toma = document.querySelector('#toma');
    if (toma) toma.textContent = `Toma ${String(actual + 1).padStart(2, '0')}`;
  };
  const arrancar = () => {
    clearInterval(temporizador);
    temporizador = setInterval(() => mostrar(actual + 1), 5000);
  };
  diapos.forEach((_, n) => {
    const p = document.createElement('button');
    p.type = 'button';
    p.setAttribute('aria-label', `Foto ${n + 1}`);
    p.addEventListener('click', () => { mostrar(n); arrancar(); });
    puntos.appendChild(p);
  });
  mostrar(0);
  if (diapos.length > 1) arrancar();
}

// Año del pie
document.querySelectorAll('.anio-actual').forEach((el) => { el.textContent = new Date().getFullYear(); });
