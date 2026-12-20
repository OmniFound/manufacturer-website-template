/*
 * Holmvent: shared behaviour for every page. No libraries.
 * Each behaviour is keyed to its own markup and does nothing on a page without it.
 * Every page reads and works without this file: it only adds behaviour.
 *
 * 1. Menu on small screens          [data-menu] with aria-controls naming the nav
 * 2. Capacity selector              [data-capacity="#table-id"] around radio inputs,
 *                                   a table with [data-spec-row] rows, and [data-spec] values anywhere
 * 3. Scroll story with call-outs    [data-story], [data-step] steps, [data-callout] call-outs
 * 4. Dimension lines that draw in   [data-draw] around .dim__line paths
 * 5. Phone bar                      [data-buybar], hidden while any [data-buybar-hide] is on screen
 */
(() => {
  document.documentElement.classList.add('js');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const canObserve = 'IntersectionObserver' in window;

  /* 1. Menu. Without the script, Menu is a link to the same links in the footer. */
  const menu = document.querySelector('[data-menu]');
  const nav = menu && document.getElementById(menu.getAttribute('aria-controls'));
  if (menu && nav) {
    const setOpen = (open) => {
      nav.classList.toggle('is-open', open);
      menu.setAttribute('aria-expanded', String(open));
      menu.textContent = open ? 'Close' : 'Menu';
    };
    menu.setAttribute('role', 'button');
    menu.setAttribute('aria-expanded', 'false');
    menu.addEventListener('click', (event) => {
      event.preventDefault();
      setOpen(!nav.classList.contains('is-open'));
    });
    menu.addEventListener('keydown', (event) => {
      if (event.key === ' ') { event.preventDefault(); menu.click(); }
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) { setOpen(false); menu.focus(); }
    });
    document.addEventListener('click', (event) => {
      if (nav.classList.contains('is-open') && !nav.contains(event.target) && !menu.contains(event.target)) setOpen(false);
    });
  }

  /*
   * 2. Capacity selector.
   * The specification table is the one source of every number. Each row has data-spec-row,
   * each value in a cell is a <data> element. Anything elsewhere on the page with
   * data-spec="row-name" (and data-part="n" for the nth value in a cell) shows the value
   * for the chosen column. Values fade out and back in; the table's blue column moves.
   */
  document.querySelectorAll('[data-capacity]').forEach((group) => {
    let table = null;
    try { table = document.querySelector(group.dataset.capacity); } catch (e) { return; }
    if (!table) return;
    const inputs = [...group.querySelectorAll('input[type="radio"]')];
    const status = document.querySelector('[data-capacity-status]');
    const targets = [...document.querySelectorAll('[data-spec]')].filter((el) => !table.contains(el));

    const valueFor = (key, column, part) => {
      const row = table.querySelector(`[data-spec-row="${key}"]`);
      const cell = row && row.cells[column];
      const item = cell && cell.querySelectorAll('data')[part];
      return item ? { text: item.textContent, value: item.value } : null;
    };

    const swap = (el, next, animate) => {
      if (el.textContent === next.text) return;
      const write = () => {
        el.textContent = next.text;
        if ('value' in el) el.value = next.value;
      };
      if (!animate || reduceMotion.matches || !el.classList.contains('swap')) { write(); return; }
      el.classList.add('is-changing');
      window.setTimeout(() => { write(); el.classList.remove('is-changing'); }, 170);
    };

    /* Where the table scrolls sideways (on a phone), bring the chosen column in beside the row headers. */
    const bringIntoView = (column, animate) => {
      const wrap = table.parentElement;
      if (!wrap || wrap.scrollWidth <= wrap.clientWidth + 1) return;
      const head = table.rows[0];
      const left = wrap.scrollLeft + head.cells[column].getBoundingClientRect().left - head.cells[0].getBoundingClientRect().right;
      wrap.scrollTo({ left: Math.max(0, left), behavior: animate && !reduceMotion.matches ? 'smooth' : 'auto' });
    };

    const show = (input, animate) => {
      const column = inputs.indexOf(input) + 1;
      if (column < 1) return;
      table.dataset.selected = String(column);
      bringIntoView(column, animate);
      targets.forEach((el) => {
        const next = valueFor(el.dataset.spec, column, Number(el.dataset.part || 0));
        if (next) swap(el, next, animate);
      });
      if (status && animate) {
        const name = valueFor('model', column, 0);
        status.textContent = `Showing the ${name ? name.text : input.value}`;
      }
    };

    group.addEventListener('change', (event) => {
      if (!inputs.includes(event.target)) return;
      show(event.target, true);
      /* The address remembers the choice, so a link opens on the same model. The canonical stays the same. */
      const url = new URL(window.location.href);
      url.searchParams.set('capacity', event.target.value);
      window.history.replaceState(null, '', url);
    });

    /* A link with ?capacity=50 opens on that model. So does a page the browser restored with another one ticked. */
    const asked = new URLSearchParams(window.location.search).get('capacity');
    const start = inputs.find((input) => input.value === asked) || inputs.find((input) => input.checked);
    if (start) {
      start.checked = true;
      show(start, false);
      /* Column widths settle once the web fonts arrive, so line the column up again then. */
      if (document.fonts) document.fonts.ready.then(() => bringIntoView(inputs.indexOf(start) + 1, false));
    }
  });

  /*
   * 3. Scroll story. On a wide screen the steps scroll past a pinned photo. The active step is the
   * last one whose top has passed the middle of the screen (the first one until then): its call-out
   * draws and the others fade back. Worked out from where the steps are, so it is right after any
   * jump. On narrower screens the story stays a plain list with a photo in each step.
   */
  const story = document.querySelector('[data-story]');
  if (story) {
    const wide = window.matchMedia('(min-width: 1000px)');
    const steps = [...story.querySelectorAll('[data-step]')];
    const callouts = [...story.querySelectorAll('[data-callout]')];
    let current = null;
    let queued = false;
    const setActive = (name) => {
      if (name === current) return;
      current = name;
      steps.forEach((step) => step.classList.toggle('is-active', step.dataset.step === name));
      callouts.forEach((callout) => callout.classList.toggle('is-active', callout.dataset.callout === name));
    };
    const pick = () => {
      queued = false;
      const middle = window.innerHeight / 2;
      let name = steps[0].dataset.step;
      steps.forEach((step) => { if (step.getBoundingClientRect().top <= middle) name = step.dataset.step; });
      setActive(name);
    };
    const onScroll = () => {
      if (!queued) { queued = true; window.requestAnimationFrame(pick); }
    };
    const live = () => {
      story.classList.toggle('is-live', wide.matches);
      if (wide.matches && steps.length) {
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll, { passive: true });
        pick();
      } else {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
        setActive(null);
      }
    };
    live();
    wide.addEventListener('change', live);
  }

  /*
   * 4. Dimension lines draw in once, when the drawing comes on screen.
   * Only set up when the visitor has not asked for less motion, and only for a drawing that is
   * not already on screen. Otherwise the lines are simply there, as they are without the script.
   */
  if (canObserve && !reduceMotion.matches) {
    document.querySelectorAll('[data-draw]').forEach((drawing) => {
      const box = drawing.getBoundingClientRect();
      if (box.top < window.innerHeight && box.bottom > 0) return;
      drawing.classList.add('is-pending');
      const observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        drawing.classList.remove('is-pending');
        observer.disconnect();
      }, { threshold: 0.3 });
      observer.observe(drawing);
    });
  }

  /* 5. Phone bar. It steps aside while the same buttons, or the installer search, are on screen. */
  const bar = document.querySelector('[data-buybar]');
  const covers = document.querySelectorAll('[data-buybar-hide]');
  if (bar && canObserve && covers.length) {
    const onScreen = new Set();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => (entry.isIntersecting ? onScreen.add(entry.target) : onScreen.delete(entry.target)));
      bar.classList.toggle('is-away', onScreen.size > 0);
    });
    covers.forEach((cover) => observer.observe(cover));
  }
})();
