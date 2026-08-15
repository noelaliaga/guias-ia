/* ==========================================================================
   copiar.js · botón de copiar en los bloques marcados con .copiable
   ──────────────────────────────────────────────────────────────────────────
   El botón lo crea este script, no el HTML. Si el script no llega a
   ejecutarse no queda un botón muerto prometiendo algo que no hace: el
   texto sigue estando ahí para seleccionarlo a mano.

   Se copia el prompt limpio. La primera línea de comentario —la que empieza
   por # y explica qué hacer con el prompt— es una instrucción para quien
   lee, no forma parte de lo que hay que pegar en Claude, así que se quita.

   Si el portapapeles falla (navegador antiguo, o página servida por http
   sin ser localhost) el botón lo dice en vez de fingir que funcionó.
   ========================================================================== */
(function () {
  'use strict';

  var ICONO_COPIAR =
    '<svg viewBox="0 0 24 24" aria-hidden="true">' +
    '<rect x="9" y="9" width="11.5" height="11.5" rx="2.2"/>' +
    '<path d="M5.6 15H4.5A1.5 1.5 0 0 1 3 13.5v-9A1.5 1.5 0 0 1 4.5 3h9A1.5 1.5 0 0 1 15 4.5v1.1"/>' +
    '</svg>';
  var ICONO_HECHO =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4.5 12.6 5 5L19.5 6.6"/></svg>';

  function textoLimpio(bloque) {
    var copia = bloque.cloneNode(true);
    // fuera la línea de comentario inicial
    var primero = copia.querySelector('.c');
    if (primero) primero.remove();
    return copia.textContent.replace(/^\s+|\s+$/g, '');
  }

  /* Método clásico: un textarea fuera de pantalla y execCommand. Funciona
     sin contexto seguro y sin permisos. */
  function porTextarea(texto) {
    return new Promise(function (ok, mal) {
      var ta = document.createElement('textarea');
      ta.value = texto;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:-9999px;opacity:0';
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, texto.length);
      try {
        document.execCommand('copy') ? ok() : mal(new Error('execCommand devolvió false'));
      } catch (e) {
        mal(e);
      } finally {
        document.body.removeChild(ta);
      }
    });
  }

  /* navigator.clipboard.writeText() exige que el documento tenga el foco.
     Si no lo tiene, en algunos navegadores no rechaza: se queda pendiente
     para siempre, y el botón se quedaría clavado sin decir nada. Por eso
     va contra reloj: si en 1,2 s no ha contestado, se pasa al método
     clásico. Nunca se deja al usuario esperando una promesa muerta. */
  function alPortapapeles(texto) {
    if (!navigator.clipboard || !window.isSecureContext || !document.hasFocus()) {
      return porTextarea(texto);
    }
    var aTiempo = new Promise(function (_, mal) {
      setTimeout(function () { mal(new Error('tiempo agotado')); }, 1200);
    });
    return Promise.race([navigator.clipboard.writeText(texto), aTiempo])
      .catch(function () { return porTextarea(texto); });
  }

  function montar(bloque, i) {
    var texto = textoLimpio(bloque);
    if (!texto) return;

    var boton = document.createElement('button');
    boton.type = 'button';
    boton.className = 'btn-copiar';
    boton.innerHTML = ICONO_COPIAR + '<span>Copiar</span>';
    boton.setAttribute('aria-label', 'Copiar el prompt ' + (i + 1));

    var aviso = document.createElement('span');
    aviso.className = 'visually-hidden';
    aviso.setAttribute('role', 'status');
    aviso.setAttribute('aria-live', 'polite');
    aviso.style.cssText =
      'position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap';

    var reloj;
    boton.addEventListener('click', function () {
      clearTimeout(reloj);
      alPortapapeles(texto).then(
        function () {
          boton.dataset.estado = 'hecho';
          boton.innerHTML = ICONO_HECHO + '<span>Copiado</span>';
          aviso.textContent = 'Prompt copiado al portapapeles';
        },
        function () {
          boton.dataset.estado = 'fallo';
          boton.innerHTML = '<span>Selecciónalo y cópialo</span>';
          aviso.textContent = 'No se ha podido copiar. Selecciona el texto a mano.';
        }
      );
      reloj = setTimeout(function () {
        delete boton.dataset.estado;
        boton.innerHTML = ICONO_COPIAR + '<span>Copiar</span>';
        aviso.textContent = '';
      }, 2400);
    });

    bloque.appendChild(boton);
    bloque.appendChild(aviso);
  }

  var bloques = document.querySelectorAll('.copiable');
  for (var i = 0; i < bloques.length; i++) montar(bloques[i], i);
})();
