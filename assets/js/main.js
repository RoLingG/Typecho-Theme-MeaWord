(() => {
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const lamps = document.querySelectorAll('.theme-switch');
  let dark = root.classList.contains('dark');
  let transition, fadeTimer;

  function apply(value, save = true) {
    dark = value;
    root.classList.toggle('dark', value);
    lamps.forEach(button => button.setAttribute('aria-pressed', String(value)));
    if (save) {
      try { localStorage.setItem('isDarkMode', value ? '1' : '0'); } catch {}
    }
  }

  function stopFade() {
    clearTimeout(fadeTimer);
    transition?.skipTransition();
    transition = null;
    root.classList.remove('mea-theme-turn', 'theme-fade');
  }

  function change(value, save = true) {
    stopFade();
    dark = value;
    if (reduce.matches) return apply(value, save);
    if (document.startViewTransition) {
      root.classList.add('mea-theme-turn');
      const current = document.startViewTransition(() => {
        if (transition === current) apply(value, save);
      });
      transition = current;
      current.ready.catch(() => {});
      current.finished.finally(() => {
        if (transition !== current) return;
        transition = null;
        root.classList.remove('mea-theme-turn');
      });
    } else {
      root.classList.add('theme-fade');
      apply(value, save);
      fadeTimer = setTimeout(stopFade, 450);
    }
  }

  window.switchDarkMode = () => change(!dark);
  window.setDark = () => { stopFade(); apply(true); };
  window.removeDark = () => { stopFade(); apply(false); };
  apply(dark, false);
  addEventListener('storage', e => {
    if (e.key === 'isDarkMode') change(e.newValue === '1', false);
  });
  addEventListener('pageshow', e => {
    if (!e.persisted) return;
    stopFade();
    try { apply(localStorage.getItem('isDarkMode') === '1', false); } catch {}
  });

  const back = document.querySelector('.scrollToTopBtn');
  const header = document.querySelector('.headbox');
  const toc = document.querySelector('.post-toc');
  let pending = false;
  function updateScroll() {
    pending = false;
    const fixed = scrollY > 900;
    const show = scrollY > root.clientHeight;
    header?.classList.toggle('fixednav', fixed);
    toc?.classList.toggle('toc-scrolled', fixed);
    if (back && back.classList.contains('showBtn') !== show) {
      back.classList.toggle('showBtn', show);
      back.inert = !show;
    }
  }
  function scheduleScroll() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(updateScroll);
  }
  for (const event of ['scroll', 'resize', 'pageshow']) {
    addEventListener(event, scheduleScroll, {passive:true});
  }
  updateScroll();
  back?.addEventListener('click', event => {
    if (!event.detail) header?.querySelector('.logo')?.focus({preventScroll:true});
    window.scrollTo({top:0, behavior:reduce.matches ? 'instant' : 'smooth'});
  });

  document.querySelectorAll('.meapost table').forEach(table => table.classList.add('table'));
  document.querySelectorAll('.meapost:not(.mea-article) a[href]').forEach(link => {
    if (/^https?:$/.test(link.protocol) && link.origin !== location.origin) {
      link.target = '_blank';
      link.relList.add('noopener', 'noreferrer');
    }
  });
})();
