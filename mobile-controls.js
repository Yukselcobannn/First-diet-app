(() => {
  const routes = {
    today: 'overview',
    meals: 'meals',
    plan: 'plan',
    water: 'waterTracker',
    profile: 'profileModal'
  };

  const scrollToRoute = route => {
    const target = document.getElementById(routes[route]);
    if (!target) return;
    if (route === 'profile') {
      target.classList.add('show');
      target.querySelector('input, select, button')?.focus({ preventScroll: true });
      return;
    }
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const bind = () => {
    const nav = document.querySelector('.mobile-nav');
    if (!nav || nav.dataset.controlsBound === 'true') return;
    nav.dataset.controlsBound = 'true';
    nav.replaceChildren();
    [
      ['today', 'Özet'],
      ['meals', 'Öğünler'],
      ['plan', 'Plan'],
      ['water', 'Su'],
      ['profile', 'Profil']
    ].forEach(([route, label]) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = route === 'today' ? 'active' : '';
      button.textContent = label;
      button.setAttribute('aria-label', label);
      button.addEventListener('click', event => {
        event.preventDefault();
        nav.querySelectorAll('button').forEach(item => item.classList.toggle('active', item === button));
        scrollToRoute(route);
      });
      nav.append(button);
    });
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bind, { once: true });
  else bind();
})();

