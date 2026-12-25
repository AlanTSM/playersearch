// TSM portada web: persistencia Vista web / Vista foro.
// Pegar en Panel -> Modulos -> Gestion de los codigos Javascript,
// crear codigo nuevo, posicion: En el indice. Sin esto, el boton de
// index_body (onclick puro) funciona igual, pero al recargar se vuelve
// a Vista web. Con esto, la eleccion guardada se reaplica al cargar.
(function () {
  function aplicar() {
    var p = document.getElementById('tsm-portada');
    var b = document.getElementById('tsm-toggle');
    if (!p || !b) return false;
    var v = 'web';
    try { v = localStorage.getItem('tsm-vista') || 'web'; } catch (e) {}
    if (v === 'foro') {
      p.classList.remove('vista-web');
      b.textContent = 'Vista web';
    } else {
      p.classList.add('vista-web');
      b.textContent = 'Vista foro';
    }
    // Respaldo: si ForoActivo quitara el onclick, enganchar el clic aqui.
    if (!b.getAttribute('onclick') && !b._tsmVista) {
      b._tsmVista = true;
      b.addEventListener('click', function () {
        var w = p.classList.toggle('vista-web');
        b.textContent = w ? 'Vista foro' : 'Vista web';
        try { localStorage.setItem('tsm-vista', w ? 'web' : 'foro'); } catch (e) {}
      });
    }
    return true;
  }
  if (!aplicar()) {
    document.addEventListener('DOMContentLoaded', aplicar);
    var n = 0;
    var t = setInterval(function () {
      if (aplicar() || ++n > 20) clearInterval(t);
    }, 250);
  }
})();
