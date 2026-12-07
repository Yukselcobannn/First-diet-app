(() => {
  const labels = { today: 'Bugün', recipes: 'Tarifler', plan: 'Plan', progress: 'İlerleme', profile: 'Profil' };
  const icons = {
    today: '<rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="5" rx="2"/><rect x="13" y="10" width="8" height="11" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/>',
    recipes: '<path d="M4 5h16v14H4z"/><path d="M8 9h8M8 13h5M8 17h8"/>',
    plan: '<path d="M4 5h16M4 10h16M4 15h10M4 20h10"/><path d="m18 16 2 2 4-5"/>',
    progress: '<path d="M4 19V5M4 19h17"/><path d="m7 15 4-4 3 2 6-7"/>',
    profile: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'
  };

  const openScreen = screen => {
    document.body.dataset.appScreen = screen;
    const title = document.getElementById('pageTitle');
    if (title) title.textContent = labels[screen];
    document.querySelectorAll('[data-app-nav]').forEach(item => {
      const active = item.dataset.appNav === screen;
      item.classList.toggle('active', active);
      if (active) item.setAttribute('aria-current', 'page');
      else item.removeAttribute('aria-current');
    });
    const hash = screen === 'today' ? '' : `#${screen}`;
    if (location.hash !== hash) history.replaceState(null, '', `${location.pathname}${location.search}${hash}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const bind = () => {
    const nav = document.querySelector('.mobile-nav');
    if (!nav || nav.dataset.controlsBound === 'true') return;
    nav.dataset.controlsBound = 'true';
    // index.html already creates mobile navigation with the full screen and back-button state.
    // Keep those controls instead of replacing them with a second, out-of-sync handler.
    if (nav.querySelector('[data-app-nav]')) return;
    nav.replaceChildren();
    Object.entries(labels).forEach(([screen, label]) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.appNav = screen;
      button.className = screen === (document.body.dataset.appScreen || 'today') ? 'active' : '';
      button.setAttribute('aria-label', label);
      button.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">${icons[screen]}</svg><span>${label}</span>`;
      button.addEventListener('click', event => {
        event.preventDefault();
        openScreen(screen);
      });
      nav.append(button);
    });
    openScreen(location.hash.slice(1) in labels ? location.hash.slice(1) : 'today');
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bind, { once: true });
  else bind();
})();

