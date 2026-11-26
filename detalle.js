// ===== Ventana "Ver más" de cada proyecto =====
// Toma los datos de proyectos.js y los muestra en el <dialog class="detalle">,
// con un carrusel de imágenes que avanza solo.

(function () {
  var dialogo = document.querySelector(".detalle");
  if (!dialogo || !window.PROYECTOS) return;

  var pista = dialogo.querySelector(".galeria-pista");
  var marco = dialogo.querySelector(".galeria-marco");
  var puntos = dialogo.querySelector(".galeria-puntos");
  var pie = dialogo.querySelector(".galeria-pie");
  var contador = dialogo.querySelector(".galeria-contador");
  var galeria = dialogo.querySelector(".galeria");

  var INTERVALO = 4500; // ms entre imágenes
  var sinAnimacion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  var actual = null;   // id del proyecto abierto
  var indice = 0;      // imagen visible
  var temporizador = null;
  var pausado = false;

  function idioma() {
    return document.documentElement.lang === "en" ? "en" : "es";
  }

  function crear(etiqueta, clase, texto) {
    var el = document.createElement(etiqueta);
    if (clase) el.className = clase;
    if (texto != null) el.textContent = texto;
    return el;
  }

  // Llena la ventana con el proyecto en el idioma actual
  function pintar(id) {
    var p = PROYECTOS[id];
    var lang = idioma();
    var t = p[lang];

    dialogo.querySelector("#detalle-tipo").textContent = t.tipo;
    dialogo.querySelector("#detalle-titulo").textContent = p.titulo;

    // Descripción
    var texto = dialogo.querySelector(".detalle-texto");
    texto.replaceChildren();
    t.descripcion.forEach(function (parrafo) { texto.append(crear("p", "", parrafo)); });

    // Etiquetas
    var etiquetas = dialogo.querySelector(".detalle-etiquetas");
    etiquetas.replaceChildren();
    p.etiquetas.forEach(function (e) { etiquetas.append(crear("li", "", e)); });

    // Retos: problema, cómo lo resolví y con qué
    var retos = dialogo.querySelector(".retos");
    retos.replaceChildren();
    t.retos.forEach(function (r) {
      var li = crear("li", "reto");
      li.append(crear("h4", "", r.problema), crear("p", "", r.solucion));
      var con = crear("ul", "reto-con");
      r.con.forEach(function (c) { con.append(crear("li", "", c)); });
      li.append(con);
      retos.append(li);
    });

    // Enlaces
    dialogo.querySelector(".detalle-codigo").href = p.codigo;
    var demo = dialogo.querySelector(".detalle-demo");
    demo.hidden = !p.demo;
    if (p.demo) demo.href = p.demo;

    // Imágenes del carrusel
    pista.replaceChildren();
    puntos.replaceChildren();
    p.imagenes.forEach(function (img, i) {
      var li = crear("li", "galeria-item");
      var im = document.createElement("img");
      im.src = img.src;
      im.alt = img[lang];
      im.width = 1200;
      im.height = 750;
      im.decoding = "async";
      if (i > 0) im.loading = "lazy";
      li.append(im);
      pista.append(li);

      var punto = crear("button", "galeria-punto");
      punto.type = "button";
      punto.setAttribute("aria-label", (lang === "en" ? "Image " : "Imagen ") + (i + 1));
      punto.addEventListener("click", function () { ir(i); reiniciar(); });
      puntos.append(punto);
    });

    var una = p.imagenes.length < 2;
    galeria.classList.toggle("galeria--una", una);
    ir(Math.min(indice, p.imagenes.length - 1), true);
  }

  // Muestra la imagen número i
  function ir(i, sinTransicion) {
    var total = pista.children.length;
    if (!total) return;
    indice = (i + total) % total;

    if (sinTransicion) pista.classList.add("sin-transicion");
    pista.style.transform = "translateX(" + (-indice * 100) + "%)";
    if (sinTransicion) { pista.offsetWidth; pista.classList.remove("sin-transicion"); }

    Array.prototype.forEach.call(pista.children, function (li, n) {
      li.setAttribute("aria-hidden", n === indice ? "false" : "true");
    });
    Array.prototype.forEach.call(puntos.children, function (b, n) {
      b.setAttribute("aria-current", n === indice ? "true" : "false");
    });
    var img = pista.children[indice].querySelector("img");
    pie.textContent = img.alt;
    contador.textContent = (indice + 1) + " / " + total;
  }

  // Avance automático (se detiene con el mouse encima o con el foco dentro)
  function detener() {
    clearInterval(temporizador);
    temporizador = null;
  }

  function reiniciar() {
    detener();
    if (sinAnimacion || pausado || !dialogo.open || pista.children.length < 2) return;
    temporizador = setInterval(function () { ir(indice + 1); }, INTERVALO);
  }

  function pausar(valor) {
    pausado = valor;
    reiniciar();
  }

  galeria.addEventListener("mouseenter", function () { pausar(true); });
  galeria.addEventListener("mouseleave", function () { pausar(false); });
  galeria.addEventListener("focusin", function () { pausar(true); });
  galeria.addEventListener("focusout", function (e) {
    if (!galeria.contains(e.relatedTarget)) pausar(false);
  });

  dialogo.querySelector(".galeria-flecha--ant").addEventListener("click", function () { ir(indice - 1); });
  dialogo.querySelector(".galeria-flecha--sig").addEventListener("click", function () { ir(indice + 1); });

  // Flechas del teclado para cambiar de imagen
  dialogo.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") { ir(indice - 1); reiniciar(); }
    if (e.key === "ArrowRight") { ir(indice + 1); reiniciar(); }
  });

  // Deslizar con el dedo en celular
  var inicioX = null;
  marco.addEventListener("touchstart", function (e) { inicioX = e.touches[0].clientX; }, { passive: true });
  marco.addEventListener("touchend", function (e) {
    if (inicioX === null) return;
    var dx = e.changedTouches[0].clientX - inicioX;
    inicioX = null;
    if (Math.abs(dx) > 40) { ir(indice + (dx < 0 ? 1 : -1)); reiniciar(); }
  });

  // Congela la página de atrás sin perder dónde estaba el usuario.
  // (Con overflow: hidden algunos navegadores regresaban al inicio al cerrar.)
  var posicion = 0;

  function bloquearPagina() {
    posicion = window.scrollY;
    document.body.style.top = -posicion + "px";
    document.documentElement.classList.add("con-ventana");
  }

  function desbloquearPagina() {
    document.documentElement.classList.remove("con-ventana");
    document.body.style.top = "";
    // "instant" para que no se vea un deslizamiento desde arriba
    window.scrollTo({ top: posicion, behavior: "instant" });
  }

  // Abrir y cerrar
  function abrir(id, boton) {
    if (!PROYECTOS[id]) return;
    actual = id;
    indice = 0;
    pausado = false;
    dialogo.origen = boton;
    pintar(id);
    bloquearPagina();
    dialogo.showModal();
    dialogo.querySelector(".detalle-caja").scrollTop = 0;
    reiniciar();
  }

  document.querySelectorAll("[data-proyecto]").forEach(function (boton) {
    boton.addEventListener("click", function () { abrir(boton.dataset.proyecto, boton); });
  });

  dialogo.querySelector(".detalle-cerrar").addEventListener("click", function () { dialogo.close(); });

  // Clic fuera de la caja (en el fondo oscuro) cierra la ventana
  dialogo.addEventListener("click", function (e) {
    if (e.target === dialogo) dialogo.close();
  });

  dialogo.addEventListener("close", function () {
    detener();
    actual = null;
    desbloquearPagina();
    if (dialogo.origen) dialogo.origen.focus({ preventScroll: true });
  });

  // Si cambian el idioma con la ventana abierta, se traduce al momento
  document.addEventListener("idioma", function () {
    if (actual) pintar(actual);
  });
})();
