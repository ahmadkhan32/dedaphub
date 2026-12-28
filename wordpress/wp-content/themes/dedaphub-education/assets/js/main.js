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

document.addEventListener('DOMContentLoaded', () => {
  const compact = window.matchMedia('(max-width: 740px)');
  document.querySelectorAll('.dh-footer-grid nav').forEach((nav) => {
    const heading = nav.querySelector('h3');
    const links = heading.nextElementSibling;
    const label = heading.textContent;
    function layout() {
      links.hidden = compact.matches;
      if (!compact.matches) {
        heading.textContent = label;
        return;
      }
      const toggle = document.createElement('button');
      toggle.type = 'button';
      toggle.textContent = label;
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-controls', links.id);
      toggle.addEventListener('click', () => {
        links.hidden = !links.hidden;
        toggle.setAttribute('aria-expanded', String(!links.hidden));
      });
      heading.replaceChildren(toggle);
    }
    compact.addEventListener?.('change', layout);
    layout();
  });

  const chat = document.querySelector('.dh-whatsapp-float');
  if (chat && window.IntersectionObserver) {
    const visible = new Set();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      chat.hidden = visible.size > 0;
    });
    document.querySelectorAll('.dh-footer, .dh-native-form, .dh-student-tool').forEach(el => observer.observe(el));
  }
  for (const form of document.querySelectorAll('.dh-native-form')) {
    const level = form.elements.preferred_level;
    const university = form.elements.preferred_university_name;
    const course = form.elements.programme_choice;
    const manual = form.elements.preferred_course;
    if (!level || !university || !course || !manual) continue;
    const renderManual = () => {
      const other = course.value === '__other__';
      manual.disabled = !other;
      manual.required = other;
      manual.closest('label').hidden = !other;
      manual.pattern = '.*\\S.*';
    };
    function refresh() {
      const previous = course.value;
      const programmes = JSON.parse(university.selectedOptions[0]?.dataset.courses || '[]');
      const empty = new Option('Select a programme', '');
      course.replaceChildren(empty);
      for (const [key, label] of Object.entries({foundation:'Foundation', diploma:'Diploma', bachelor:'Bachelor’s', masters:'Master’s', phd:'PhD'})) {
        if (level.value && key !== level.value) continue;
        const names = new Set(programmes.filter(([l]) => l === key).map(([,name]) => name));
        if (!names.size) continue;
        const group = document.createElement('optgroup');
        group.label = label;
        for (const name of [...names].sort()) group.append(new Option(name, name));
        course.append(group);
      }
      if (course.options.length === 1) empty.text = university.value ? 'No listed courses at this level' : 'Choose a university or enter your own course';
      course.append(new Option('Other — enter my own course', '__other__'));
      course.value = [...course.options].some(o => o.value === previous) ? previous : '';
      renderManual();
    }
    university.addEventListener('change', () => {
      if (course.value !== '__other__') course.value = '';
      refresh();
    });
    level.addEventListener('change', refresh);
    course.addEventListener('change', renderManual);
    refresh();
    course.disabled = false;
    course.closest('label').hidden = false;
  }
});
