document.querySelectorAll('nav a[data-section]').forEach((enlace, i) => {
  enlace.addEventListener('click', function(e) {
    e.preventDefault();

    const secciones = document.querySelectorAll('section');
    if (secciones[i]) {
      secciones[i].scrollIntoView({ behavior: 'smooth' });
    }
    document.querySelectorAll('nav a').forEach(a => a.classList.remove('active'));
    this.classList.add('active');
  });
});

var typed = new Typed(".text", {
    strings: ["Hola, bienvenido", "Esta es la seccion de mi educacion", "Soy un apasionado desarrollador web JR", "Programador Frontend"],
    typeSpeed: 100,
    backSpeed: 100,
    backDelay: 1000,
    loop: true,
    showCursor: false
  })