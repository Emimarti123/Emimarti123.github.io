// Cambiar entre tema claro y oscuro (se guarda para la próxima visita)
document.querySelector(".theme-toggle").addEventListener("click", function () {
  var root = document.documentElement;
  var actual = root.getAttribute("data-theme") ||
    (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  var nuevo = actual === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", nuevo);
  try { localStorage.setItem("tema", nuevo); } catch (e) {}
});

// ===== Idioma (español / inglés) =====
// El español está en el HTML; el inglés en traducciones.js.

var conTexto = document.querySelectorAll("[data-i18n]");
var conEtiqueta = document.querySelectorAll("[data-i18n-label]");
var conContenido = document.querySelectorAll("[data-i18n-content]");
var conAlt = document.querySelectorAll("[data-i18n-alt]");

// Guarda el texto original en español de cada elemento
conTexto.forEach(function (el) { el.dataset.es = el.textContent.trim(); });
conEtiqueta.forEach(function (el) { el.dataset.esLabel = el.getAttribute("aria-label"); });
conContenido.forEach(function (el) { el.dataset.esContent = el.getAttribute("content"); });
conAlt.forEach(function (el) { el.dataset.esAlt = el.getAttribute("alt"); });

function traducir(clave, idioma, original) {
  if (idioma === "es") return original;
  var tabla = (window.TRADUCCIONES || {})[idioma] || {};
  return tabla[clave] || original;
}

function aplicarIdioma(idioma) {
  document.documentElement.lang = idioma;

  conTexto.forEach(function (el) {
    var texto = traducir(el.dataset.i18n, idioma, el.dataset.es);
    if (el.hasAttribute("data-escribir")) {
      // Textos con efecto de escritura: se actualiza lo que se va a escribir
      el.dataset.texto = texto;
      if (el.hasAttribute("aria-label")) el.setAttribute("aria-label", texto);
      if (el.dataset.estado === "pendiente" || el.dataset.estado === "escribiendo") return;
    }
    el.textContent = texto;
  });

  conEtiqueta.forEach(function (el) {
    el.setAttribute("aria-label", traducir(el.dataset.i18nLabel, idioma, el.dataset.esLabel));
  });
  conContenido.forEach(function (el) {
    el.setAttribute("content", traducir(el.dataset.i18nContent, idioma, el.dataset.esContent));
  });
  conAlt.forEach(function (el) {
    el.setAttribute("alt", traducir(el.dataset.i18nAlt, idioma, el.dataset.esAlt));
  });

  // Avisa a otras partes de la página (la ventana de proyectos) del cambio
  document.dispatchEvent(new CustomEvent("idioma", { detail: idioma }));
}

// Idioma inicial: el que eligió antes, o el del navegador
var idioma = "es";
try { idioma = localStorage.getItem("idioma") || ""; } catch (e) {}
if (idioma !== "es" && idioma !== "en") {
  idioma = (navigator.language || "es").toLowerCase().indexOf("es") === 0 ? "es" : "en";
}
if (idioma !== "es") aplicarIdioma(idioma);

var botonIdioma = document.querySelector(".lang-toggle");
if (botonIdioma) {
  botonIdioma.addEventListener("click", function () {
    idioma = idioma === "es" ? "en" : "es";
    aplicarIdioma(idioma);
    try { localStorage.setItem("idioma", idioma); } catch (e) {}
  });
}

// Si alguien prefiere menos movimiento, todo aparece sin animar
var sinAnimacion = matchMedia("(prefers-reduced-motion: reduce)").matches;

// ===== Efecto de máquina de escribir =====

// Prepara un elemento: guarda su texto, reserva su alto y lo vacía
function preparar(el) {
  var texto = el.textContent.trim();
  el.dataset.texto = texto;
  el.dataset.estado = "pendiente";
  el.setAttribute("aria-label", texto); // los lectores de pantalla leen el texto completo
  el.style.minHeight = el.offsetHeight + "px"; // evita que la página brinque
  el.textContent = "";
}

// Escribe el texto letra por letra; la promesa se cumple al terminar.
// Lee el texto en cada letra por si cambian el idioma a la mitad.
function escribir(el, velocidad) {
  return new Promise(function (listo) {
    var i = 0;
    el.dataset.estado = "escribiendo";
    el.classList.add("escribiendo");
    (function siguiente() {
      var texto = el.dataset.texto;
      el.textContent = texto.slice(0, ++i);
      if (i < texto.length) {
        setTimeout(siguiente, velocidad);
      } else {
        el.dataset.estado = "listo";
        listo();
      }
    })();
  });
}

function esperar(ms) {
  return new Promise(function (r) { setTimeout(r, ms); });
}

// Inicio: primero el nombre, luego el rol y al final el botón
var hero = document.querySelector(".hero");
if (hero && !sinAnimacion) {
  hero.classList.add("hero--animando");
  var partes = Array.prototype.slice.call(hero.querySelectorAll('[data-escribir="hero"]'));
  partes.forEach(preparar);

  partes.reduce(function (cadena, el, i) {
    return cadena.then(function () {
      if (i > 0) partes[i - 1].classList.remove("escribiendo");
      return escribir(el, i === 0 ? 12 : 15).then(function () { return esperar(40); });
    });
  }, Promise.resolve()).then(function () {
    hero.classList.add("hero--listo"); // muestra el botón
  });
}

// Títulos de sección: se escriben cuando aparecen en pantalla
var titulos = document.querySelectorAll('[data-escribir=""]');
if (titulos.length && !sinAnimacion && "IntersectionObserver" in window) {
  var observador = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada) {
      if (!entrada.isIntersecting) return;
      var el = entrada.target;
      observador.unobserve(el);
      el.closest(".seccion").classList.add("seccion--visible");
      escribir(el, 25).then(function () {
        return esperar(1200);
      }).then(function () {
        el.classList.remove("escribiendo");
      });
    });
  }, { threshold: 0.6 });

  titulos.forEach(function (el) {
    preparar(el);
    el.closest(".seccion").classList.add("seccion--oculta");
    observador.observe(el);
  });
}
