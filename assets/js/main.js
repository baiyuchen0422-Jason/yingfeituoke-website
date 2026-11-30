(() => {
  'use strict';

  document.querySelectorAll('[data-current-year]').forEach((element) => {
    element.textContent = String(new Date().getFullYear());
  });
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = window.matchMedia('(max-width: 700px)');
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('#primary-navigation');
  const backToTop = document.querySelector('.back-to-top');

  // Reserve the original header space while its visible surface becomes smaller.
  if (header && toggle && navigation) {
    const label = toggle.querySelector('.menu-label');
    const setOpen = (open, restoreFocus = false) => {
      toggle.setAttribute('aria-expanded', String(open));
      navigation.classList.toggle('is-open', open);
      label.textContent = open ? '收起导航' : '展开导航';
      if (restoreFocus) toggle.focus();
    };
    toggle.hidden = false;
    header.classList.add('nav-ready');
    header.parentElement.classList.add('is-enhanced');
    toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
    navigation.addEventListener('click', (event) => {
      if (event.target.closest('a')) setOpen(false);
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') setOpen(false, true);
    });
    document.addEventListener('click', (event) => {
      if (!header.contains(event.target)) setOpen(false);
    });
    header.addEventListener('focusout', (event) => {
      if (event.relatedTarget && !header.contains(event.relatedTarget)) setOpen(false);
    });
    mobile.addEventListener('change', () => {
      const active = document.activeElement;
      const focusWillBeHidden = mobile.matches ? navigation.contains(active) : active === toggle;
      setOpen(false, focusWillBeHidden && mobile.matches);
      if (focusWillBeHidden && !mobile.matches) navigation.querySelector('a').focus();
    });
  }
  if (backToTop) {
    backToTop.addEventListener('click', (event) => {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
      document.querySelector('.brand')?.focus({ preventScroll: true });
    });
  }

  // All articles remain in HTML; controls appear after their handlers are ready.
  const filters = document.querySelector('[data-insight-filters]');
  if (filters) {
    const cards = [...document.querySelectorAll('.insights-grid [data-topics]')];
    const count = document.querySelector('[data-filter-count]');
    const empty = document.querySelector('[data-filter-empty]');
    const buttons = [...filters.querySelectorAll('button[data-filter]')];
    filters.addEventListener('click', (event) => {
      const button = event.target.closest('button[data-filter]');
      if (!button || !filters.contains(button)) return;
      const selected = button.dataset.filter;
      let visible = 0;
      cards.forEach((card) => {
        const show = selected === 'all' || card.dataset.topics.split(' ').includes(selected);
        card.hidden = !show;
        if (show) visible += 1;
      });
      buttons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
      if (count) count.textContent = button.textContent.trim() + ' · ' + visible + ' 篇文章';
      if (empty) empty.hidden = visible !== 0;
    });
    filters.hidden = false;
  }

  const toc = document.querySelector('.article-toc');
  const articleBody = document.querySelector('.page-insight-detail .article-body');
  const progress = document.querySelector('.reading-progress');
  const headings = articleBody ? [...articleBody.querySelectorAll('h2[id]')] : [];
  const tocLinks = toc ? [...toc.querySelectorAll('a[href^="#"]')] : [];
  if (toc) {
    const desktopToc = window.matchMedia('(min-width: 1100px)');
    const details = toc.querySelector('details');
    const setTocMode = () => { details.open = desktopToc.matches; };
    setTocMode();
    desktopToc.addEventListener('change', setTocMode);
    toc.addEventListener('click', (event) => {
      if (event.target.closest('a') && !desktopToc.matches) details.open = false;
    });
  }
  if (progress && headings.length) progress.hidden = false;

  let framePending = false;
  let currentSection = '';
  const updateScroll = () => {
    framePending = false;
    document.documentElement.classList.toggle('is-scrolled', window.scrollY > 40);
    if (backToTop) backToTop.hidden = window.scrollY < 480;
    if (!articleBody || !headings.length) return;
    const offset = (header?.getBoundingClientRect().height || 80) + 28;
    const anchorOffset = parseFloat(getComputedStyle(headings[0]).scrollMarginTop) || offset;
    let active = headings[0].id;
    headings.forEach((heading) => {
      if (heading.getBoundingClientRect().top <= Math.max(offset + 12, anchorOffset + 2)) active = heading.id;
    });
    if (active !== currentSection) {
      currentSection = active;
      tocLinks.forEach((link) => {
        if (link.hash === '#' + active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }
    if (progress) {
      const rect = articleBody.getBoundingClientRect();
      const distance = Math.max(1, rect.height - window.innerHeight + offset);
      const value = Math.min(1, Math.max(0, (offset - rect.top) / distance));
      progress.querySelector('span').style.transform = 'scaleX(' + value + ')';
      progress.setAttribute('aria-valuenow', String(Math.round(value * 100)));
    }
  };
  const requestScrollUpdate = () => {
    if (!framePending) {
      framePending = true;
      window.requestAnimationFrame(updateScroll);
    }
  };
  window.addEventListener('scroll', requestScrollUpdate, { passive: true });
  window.addEventListener('resize', requestScrollUpdate);
  window.addEventListener('load', requestScrollUpdate);
  updateScroll();

  // Never pre-hide content: observer/animation failures leave it fully readable.
  if ('IntersectionObserver' in window && typeof Element.prototype.animate === 'function' && !reducedMotion.matches) {
    const animations = new Set();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        if (reducedMotion.matches) return;
        const animation = entry.target.animate(
          [{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'translateY(0)' }],
          { duration: 600, delay: Number(entry.target.dataset.revealDelay || 0), easing: 'cubic-bezier(.2,.65,.3,1)' }
        );
        animations.add(animation);
        animation.addEventListener('finish', () => animations.delete(animation), { once: true });
      });
    }, { threshold: 0.08 });
    document.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element));
    reducedMotion.addEventListener('change', () => {
      if (reducedMotion.matches) {
        observer.disconnect();
        animations.forEach((animation) => animation.cancel());
        animations.clear();
      }
    });
  }
})();
