(() => {
  'use strict';
  const select = (s) => document.querySelector(s);
  const root = document.documentElement;
  const theme = select('.theme');
  function setTheme(dark) {
    root.dataset.theme = dark ? 'dark' : 'light';
    theme.setAttribute('aria-pressed', String(dark));
    theme.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
    select('meta[name="theme-color"]').content = dark ? '#141514' : '#f8f7f2';
  }
  setTheme(root.dataset.theme === 'dark');
  theme.addEventListener('click', () => {
    setTheme(root.dataset.theme !== 'dark');
    try { localStorage.setItem('ner-theme', root.dataset.theme); } catch {}
  });
  select('.year').textContent = new Date().getFullYear();

  const nav = select('.nav');
  const menu = select('.burger');
  const header = select('.site-header');
  function setMenu(open) {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  }
  menu.addEventListener('click', e => {
    const open = !nav.classList.contains('open');
    setMenu(open);
    if (open && e.detail === 0) nav.querySelector('a').focus();
  });
  document.addEventListener('click', (e) => {
    if (!menu.contains(e.target) && nav.classList.contains('open')) setMenu(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      setMenu(false);
      menu.focus();
    }
  });
  header.addEventListener('focusout', (e) => {
    if (e.relatedTarget && !header.contains(e.relatedTarget)) setMenu(false);
  });
  matchMedia('(max-width: 785px)').addEventListener('change', () => setMenu(false));
  const anchors = Array.from(nav.querySelectorAll('a'));
  const pages = anchors.map(a => select(a.hash));
  let current = 0;
  function highlightSection() {
    header.classList.toggle('elevated', scrollY > 12);
    const end = Math.ceil(scrollY + innerHeight) >= root.scrollHeight - 1;
    const line = Math.min(innerHeight * .42, 345);
    const index = end ? pages.length - 1 : pages.reduce((active, el, i) =>
      el.getBoundingClientRect().top <= line ? i : active, 0);
    if (index === current) return;
    anchors[current].removeAttribute('aria-current');
    anchors[index].setAttribute('aria-current', 'page');
    current = index;
  }
  addEventListener('scroll', highlightSection, {passive:true});
  addEventListener('resize', highlightSection);
  highlightSection();

  const groups = Array.from(document.querySelectorAll('.skill-list details'));
  const allSkills = select('.all-skills');
  const allOpen = () => groups.every(el => el.open);
  function showState() {
    const expanded = allOpen();
    allSkills.firstChild.textContent = expanded ? 'Collapse all ' : 'Expand all ';
    allSkills.lastChild.textContent = expanded ? '−' : '+';
    highlightSection();
  }
  allSkills.addEventListener('click', () => {
    const open = !allOpen();
    groups.forEach(el => el.open = open);
    showState();
  });
  groups.forEach(group => group.addEventListener('toggle', showState));

  const track = select('.tape-track');
  const stack = select('.tech-list');
  for (let i = 0; i < 3; i++) {
    const clone = stack.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    track.append(clone);
  }
  const face = select('.face');
  const glass = select('.display');
  const look = (x = 0, y = 0) => {
    face.style.transform = 'translate(' + x + 'px,' + y + 'px)';
  };
  let heroVisible = true;
  const isFine = matchMedia('(hover:hover) and (pointer:fine)');
  const gazeAt = e => {
    if (!heroVisible || !isFine.matches) return;
    const b = glass.getBoundingClientRect();
    const dx = (e.clientX - b.left) / b.width - .47;
    const dy = (e.clientY - b.top) / b.height - .33;
    look(Math.tanh(dx * 1.6) * 35, Math.tanh(dy * 1.6) * 21);
  };
  document.addEventListener('pointermove', gazeAt, {passive:true});
  document.addEventListener('pointerleave', () => look());
  if ('IntersectionObserver' in window) {
    const visible = new IntersectionObserver(entries => {
      entries.forEach(({target,isIntersecting}) => {
        if (target === glass) {
          heroVisible = isIntersecting;
          if (!isIntersecting) look();
        } else if (isIntersecting) {
          target.classList.add('arrived');
          visible.unobserve(target);
        }
      });
    }, {threshold: .07});
    visible.observe(glass);
    document.querySelectorAll('.reveal').forEach(el => visible.observe(el));
  }
})();
