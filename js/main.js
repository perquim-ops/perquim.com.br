/* Perquim, site v1 */
(function () {
  var WHATSAPP_NUMERO = '5551996616864';
  var WHATSAPP_MSG = 'Olá, Juliana. Vim pelo site da Perquim e quero conversar sobre recrutamento e seleção na minha empresa.';
  var link = 'https://wa.me/' + WHATSAPP_NUMERO + '?text=' + encodeURIComponent(WHATSAPP_MSG);
  document.querySelectorAll('[data-whatsapp]').forEach(function (a) {
    a.setAttribute('href', link); a.setAttribute('target', '_blank'); a.setAttribute('rel', 'noopener');
  });

  // Menu no celular
  var topo = document.getElementById('topo');
  var btn = document.querySelector('.menu-btn'), menu = document.getElementById('menu');
  btn.addEventListener('click', function () {
    var ab = menu.classList.toggle('aberto');
    btn.setAttribute('aria-expanded', ab ? 'true' : 'false');
  });
  menu.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { menu.classList.remove('aberto'); btn.setAttribute('aria-expanded', 'false'); });
  });

  // Item ativo do menu
  if ('IntersectionObserver' in window) {
    var links = {}; menu.querySelectorAll('a').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting && links[e.target.id]) { Object.values(links).forEach(function (l) { l.classList.remove('on'); }); links[e.target.id].classList.add('on'); } });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main section[id]').forEach(function (s) { io.observe(s); });
  }

  // Formulário (Formspree ou serviço compatível)
  var form = document.getElementById('form-contato');
  var status = form.querySelector('.form-status');
  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    if (form.action.indexOf('SEU_ID_FORMSPREE') !== -1) {
      status.textContent = 'Formulário ainda não configurado. Use o WhatsApp, por favor.';
      return;
    }
    status.textContent = 'Enviando...';
    fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
      .then(function (r) {
        if (r.ok) { form.reset(); status.textContent = 'Mensagem recebida. A Juliana responde em breve.'; }
        else { status.textContent = 'Não foi possível enviar agora. Tente pelo WhatsApp.'; }
      })
      .catch(function () { status.textContent = 'Não foi possível enviar agora. Tente pelo WhatsApp.'; });
  });

  var ano = document.getElementById('ano'); if (ano) ano.textContent = new Date().getFullYear();
})();
