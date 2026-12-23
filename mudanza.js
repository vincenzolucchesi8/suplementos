/* papelito.online vence el 6-ene-2027 y no se renueva. La app instalada en el
   iPhone tiene su propio almacen y no puede llevarse la clave sola: por eso se
   copia el enlace con la clave, que sirve igual en Safari y en el campo que
   muestra clave.js al abrir el icono nuevo. Este archivo se borra cuando el
   dominio viejo ya no exista. */
(function () {
  if (!location.hostname.endsWith('papelito.online')) return;
  const panel = document.getElementById('panel-hoy');
  if (!panel) return;

  const enlace = 'https://protocolo.minifin.online/' + (TOKEN ? '#k=' + encodeURIComponent(TOKEN) : '');
  const esApple = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  document.querySelector('.instalar')?.remove();
  const el = document.createElement('div');
  el.className = 'instalar';
  el.innerHTML =
    '<img class="ins-ico" src="icon-192.png" alt="">' +
    '<div class="ins-txt"><b>El tablero se muda</b>' +
      '<span>Esta dirección se apaga el 6 de enero. Tus datos ya están en la nueva.' +
      (esApple ? ' Copia tu enlace, ábrelo en Safari y agrégalo a tu inicio. Si el ícono nuevo te pide la clave, pega ahí lo mismo.' : '') +
      '</span><button class="mud-ir" type="button">' + (esApple ? 'Copiar mi enlace' : 'Abrir la nueva') + '</button></div>';
  const boton = el.querySelector('.mud-ir');
  boton.onclick = async () => {
    if (!esApple) { location.href = enlace; return; }
    try { await navigator.clipboard.writeText(enlace); boton.textContent = 'Copiado. Ahora pégalo en Safari'; }
    catch (e) { location.href = enlace; }
  };
  panel.insertBefore(el, panel.firstChild);
})();
