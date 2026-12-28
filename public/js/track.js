// Blueprint C2 events. Nothing is sent anywhere: they collect in window.dataLayer until an analytics
// tool is chosen and reads it.
(() => {
  const log = (event, detail) => (window.dataLayer = window.dataLayer || []).push({ event, page: location.pathname, ...detail });
  document.addEventListener('click', e => {
    const a = e.target.closest('a');
    if (!a) return;
    const href = a.getAttribute('href') || '';
    if (href === '/book-a-demo') log('book_demo_click', { position: a.closest('header') ? 'nav' : a.closest('footer') ? 'footer' : a.closest('section')?.id || 'page' });
    if (href.startsWith('https://soothsayeranalytics.com')) log('soothsayer_click');
  });
  document.querySelectorAll('details[name="faq"]').forEach(d => d.addEventListener('toggle', () => d.open && log('faq_open', { question: d.querySelector('summary').textContent })));
  document.addEventListener('demo-submit', () => log('demo_submit'));
})();
