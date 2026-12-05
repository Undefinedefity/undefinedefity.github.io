const filters = document.querySelector('.filters');
if (filters) {
  const choices = [...filters.querySelectorAll('[data-filter]')];
  const cards = [...document.querySelectorAll('.archive-grid [data-category]')];
  const langLink = document.querySelector('a.language');
  const langBaseHref = langLink ? langLink.getAttribute('href') : null;

  function syncLanguageLink(category) {
    if (!langLink || !langBaseHref) return;
    const target = new URL(langBaseHref, location.origin);
    if (category === 'all') target.searchParams.delete('category');
    else target.searchParams.set('category', category);
    langLink.setAttribute('href', target.pathname + target.search + target.hash);
  }

  function filter() {
    const requested = new URL(location.href).searchParams.get('category') || 'all';
    const category = choices.some((choice) => choice.dataset.filter === requested) ? requested : 'all';
    choices.forEach((choice) => choice.setAttribute('aria-pressed', String(choice.dataset.filter === category)));
    cards.forEach((card) => { card.hidden = category !== 'all' && card.dataset.category !== category; });
    syncLanguageLink(category);
  }

  filters.hidden = false;
  filter();
  filters.addEventListener('click', (event) => {
    const button = event.target.closest('[data-filter]');
    if (!button) return;
    const url = new URL(location.href);
    const category = button.dataset.filter;
    if (category === 'all') url.searchParams.delete('category');
    else url.searchParams.set('category', category);
    if (url.href !== location.href) history.pushState(null, '', url);
    filter();
  });
  window.addEventListener('popstate', filter);
}

document.querySelectorAll('[data-embed]').forEach((button) => {
  button.addEventListener('click', () => {
    const frame = document.createElement('iframe');
    frame.title = button.dataset.title || '';
    frame.src = button.dataset.embed;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    button.parentElement.replaceChildren(frame);
    frame.focus();
  }, { once: true });
});
