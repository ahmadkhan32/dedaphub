document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.getElementById('dhMobileToggle');
  const nav = document.getElementById('dhPrimaryNav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
  }

  // Keyboard accessible dropdowns
  document.querySelectorAll('.dh-nav li.menu-item-has-children > a').forEach((anchor) => {
    anchor.setAttribute('aria-haspopup', 'true');
    anchor.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        anchor.parentElement.classList.remove('is-open');
      }
    });
  });
});
