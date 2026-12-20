/*
 * Holmvent: the range page. Filters and compare. No libraries.
 * The page reads and works without this file: the filter form submits and the full list shows,
 * and a comparison of the three 3.5 kW models is already in the HTML.
 *
 * 1. Filters   [data-filters] form, [data-results] list of [data-product] cards, [data-count]
 *              Every figure is read from the card's data attributes, which match its visible text.
 * 2. Compare   [data-compare] boxes on the cards, [data-compare-bar], and the table in [data-compare-table]
 */
(() => {
  const form = document.querySelector('[data-filters]');
  const list = document.querySelector('[data-results]');
  if (!form || !list) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const narrow = window.matchMedia('(max-width: 1099px)');
  const cards = [...list.querySelectorAll('[data-product]')];
  const total = cards.length;
  const items = cards.map((card, index) => ({
    card, index,
    capacity: Number(card.dataset.kw),
    quiet: Number(card.dataset.quiet),
    seer: Number(card.dataset.seer),
  }));
  const scrollTo = (el) => el.scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth', block: 'start' });

  /* 1. Filters ------------------------------------------------------------ */

  const KEYS = ['capacity', 'room', 'energy', 'feature', 'sort'];
  const counts = document.querySelectorAll('[data-count]');
  const empty = document.querySelector('[data-empty]');
  const submit = form.querySelector('[data-submit]');
  const toggle = form.querySelector('[data-filter-toggle]');
  const panel = toggle && document.getElementById(toggle.getAttribute('aria-controls'));
  const results = document.getElementById('models');

  /* What the form says now. The sort select sits outside the form but belongs to it, so FormData includes it. */
  const read = () => {
    const data = new FormData(form);
    return {
      capacity: data.getAll('capacity'),
      room: data.get('room') || '',
      energy: data.get('energy') || '',
      feature: data.getAll('feature'),
      sort: data.get('sort') || 'model',
    };
  };

  const matches = (card, s) => {
    const d = card.dataset;
    const features = (d.features || '').split(' ').filter(Boolean);
    if (s.capacity.length && !s.capacity.includes(d.kw)) return false;
    if (s.room && d.kw !== s.room) return false;   /* each room size band has one capacity */
    if (s.energy && d.energy !== s.energy) return false;
    return s.feature.every((feature) => features.includes(feature));
  };

  const order = {
    model: (a, b) => a.index - b.index,
    quiet: (a, b) => a.quiet - b.quiet || a.index - b.index,
    seer: (a, b) => b.seer - a.seer || a.index - b.index,
    capacity: (a, b) => a.capacity - b.capacity || a.index - b.index,
  };

  const products = (n) => `${n} product${n === 1 ? '' : 's'}`;

  const apply = (s, remember) => {
    let shown = 0;
    items.forEach(({ card }) => {
      const show = matches(card, s);
      card.hidden = !show;
      if (show) shown += 1;
    });
    [...items].sort(order[s.sort] || order.model).forEach(({ card }) => list.appendChild(card));

    const text = shown === total ? products(total) : `${shown} of ${products(total)}`;
    counts.forEach((el) => { el.textContent = text; });
    if (empty) empty.hidden = shown > 0;
    if (submit) submit.textContent = shown ? `Show ${products(shown)}` : 'No products match';

    const active = s.capacity.length + s.feature.length + (s.room ? 1 : 0) + (s.energy ? 1 : 0);
    if (toggle) toggle.textContent = active ? `Filter and sort (${active})` : 'Filter and sort';

    /* The address keeps the choice, so it can be shared or bookmarked. The canonical stays the plain page. */
    if (remember) {
      const url = new URL(window.location.href);
      KEYS.forEach((key) => url.searchParams.delete(key));
      s.capacity.forEach((value) => url.searchParams.append('capacity', value));
      if (s.room) url.searchParams.set('room', s.room);
      if (s.energy) url.searchParams.set('energy', s.energy);
      s.feature.forEach((value) => url.searchParams.append('feature', value));
      if (s.sort !== 'model') url.searchParams.set('sort', s.sort);
      window.history.replaceState(null, '', url);
    }
  };

  /* A link such as ?capacity=35 opens with that filter on. Without one, the form keeps what the browser restored. */
  const params = new URLSearchParams(window.location.search);
  if (KEYS.some((key) => params.has(key))) {
    [...form.elements].forEach((el) => {
      if (!KEYS.includes(el.name)) return;
      if (el.type === 'checkbox') el.checked = params.getAll(el.name).includes(el.value);
      else if (el.type === 'radio') el.checked = (params.get(el.name) || '') === el.value;
      else if (el.tagName === 'SELECT') {
        el.value = params.get(el.name) || '';
        if (el.selectedIndex < 0) el.selectedIndex = 0;
      }
    });
  }
  apply(read(), false);

  /* The list changes as soon as a filter does. The sort select is outside the form, so listen on the document. */
  document.addEventListener('change', (event) => {
    if (event.target.form === form) apply(read(), true);
  });

  /* On small screens the filters fold away behind a toggle; on wide screens they are always open. */
  const setOpen = (open) => {
    if (!toggle || !panel) return;
    panel.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
  };
  const fit = () => {
    if (!toggle || !panel) return;
    toggle.hidden = !narrow.matches;
    setOpen(!narrow.matches);
  };
  if (toggle && panel) {
    toggle.addEventListener('click', () => setOpen(panel.hidden));
    fit();
    narrow.addEventListener('change', fit);
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    apply(read(), true);
    if (narrow.matches) { setOpen(false); scrollTo(results); }
  });

  document.querySelectorAll('[data-clear]').forEach((link) => link.addEventListener('click', (event) => {
    event.preventDefault();
    form.reset();
    apply(read(), true);
  }));

  /* 2. Compare ------------------------------------------------------------ */

  const boxes = [...document.querySelectorAll('[data-compare]')];
  const bar = document.querySelector('[data-compare-bar]');
  const holder = document.querySelector('[data-compare-table]');
  if (!boxes.length || !bar || !holder) return;

  const MAX = 4;
  const barCount = bar.querySelector('[data-compare-count]');
  const barList = bar.querySelector('[data-compare-list]');
  const go = bar.querySelector('[data-compare-go]');
  const clear = bar.querySelector('[data-compare-clear]');
  const section = document.getElementById('compare');
  const heading = document.getElementById('compare-heading');
  const intro = document.querySelector('[data-compare-intro]');
  const cardFor = (code) => cards.find((card) => card.dataset.code === code);
  let chosen = boxes.filter((box) => box.checked).map((box) => box.value).slice(0, MAX);

  const make = (tag, text, className) => {
    const el = document.createElement(tag);
    if (text != null) el.textContent = text;
    if (className) el.className = className;
    return el;
  };
  const listOf = (names) => (names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`);

  const update = () => {
    const n = chosen.length;
    bar.hidden = n === 0;
    document.body.classList.toggle('has-compare', n > 0);
    barCount.textContent = n >= MAX ? `${n} of ${MAX} chosen, the most at once` : `${n} of ${MAX} chosen`;
    go.disabled = n < 2;
    go.textContent = n < 2 ? 'Tick one more' : `Compare ${n}`;
    boxes.forEach((box) => {
      box.checked = chosen.includes(box.value);
      box.disabled = !box.checked && n >= MAX;
      box.closest('[data-product]').classList.toggle('is-chosen', box.checked);
    });
    barList.replaceChildren(...chosen.map((code) => {
      const name = cardFor(code).dataset.name;
      const item = make('li');
      item.append(make('span', name));
      const remove = make('button', 'Remove');
      remove.type = 'button';
      remove.append(make('span', ` ${name}`, 'visually-hidden'));
      remove.addEventListener('click', () => { chosen = chosen.filter((c) => c !== code); update(); });
      item.append(remove);
      return item;
    }));
  };

  boxes.forEach((box) => box.addEventListener('change', () => {
    chosen = box.checked ? [...chosen, box.value].slice(0, MAX) : chosen.filter((code) => code !== box.value);
    update();
  }));
  clear.addEventListener('click', () => { chosen = []; update(); });

  /*
   * The table, built the same way as the one in the HTML. A row marks its best figure in blue
   * only where a higher or lower figure is better and the chosen models differ.
   */
  const yesNo = (feature) => (d) => ((d.features || '').split(' ').includes(feature) ? 'Yes' : 'No');
  const ROWS = [
    { group: 'Performance' },
    { label: 'Cooling capacity', text: (d) => `${d.cooling} kW` },
    { label: 'SEER, cooling (energy class)', text: (d) => d.seer, energy: (d) => d.energy, value: (d) => Number(d.seer), best: 'high' },
    { label: 'Indoor unit, quiet mode', text: (d) => `${d.quiet} dB(A)`, value: (d) => Number(d.quiet), best: 'low' },
    { label: 'Suggested room size', text: (d) => `${d.room} m²` },
    { group: 'Design and features' },
    { label: 'Slim, flat-front design', text: yesNo('slim') },
    { label: 'Air purifier filter', text: yesNo('purifier') },
    { label: 'Heats as well as cools', text: () => 'Yes' },
    { label: 'Wi-Fi, app and voice control', text: () => 'Built in' },
    { label: 'Warranty, parts and labour', text: () => '7 years' },
  ];

  const build = (codes) => {
    const models = codes.map((code) => cardFor(code).dataset);
    const names = models.map((d) => d.name);
    const table = make('table', null, 'spec r-ctable');
    const caption = make('caption', `The ${listOf(names)} compared`);
    caption.id = 'compare-caption';
    table.append(caption);

    const headRow = make('tr');
    const corner = make('th');
    corner.scope = 'col';
    corner.append(make('span', 'Specification', 'visually-hidden'));
    headRow.append(corner);
    models.forEach((d) => {
      const th = make('th', d.name);
      th.scope = 'col';
      th.append(make('span', d.code, 'mono'));
      headRow.append(th);
    });
    const thead = make('thead');
    thead.append(headRow);
    table.append(thead);

    let body = null;
    ROWS.forEach((row) => {
      if (row.group) {
        body = make('tbody');
        const tr = make('tr', null, 'group');
        const th = make('th', row.group);
        th.scope = 'rowgroup';
        tr.append(th, ...models.map(() => make('td')));
        body.append(tr);
        table.append(body);
        return;
      }
      const tr = make('tr');
      const th = make('th', row.label);
      th.scope = 'row';
      tr.append(th);
      const values = row.value ? models.map(row.value) : [];
      const differ = values.some((v) => v !== values[0]);
      const best = row.best === 'high' ? Math.max(...values) : Math.min(...values);
      models.forEach((d, i) => {
        const td = make('td', row.text(d));
        if (row.energy) td.append(make('span', row.energy(d), 'energy'));
        if (row.best && differ && values[i] === best) {
          td.className = 'is-best';
          td.append(make('span', ' (best)', 'visually-hidden'));
        }
        tr.append(td);
      });
      body.append(tr);
    });
    return table;
  };

  go.addEventListener('click', () => {
    if (chosen.length < 2) return;
    holder.replaceChildren(build(chosen));
    const names = chosen.map((code) => cardFor(code).dataset.name);
    if (intro) intro.textContent = `Your choice of ${chosen.length} products, side by side: the ${listOf(names)}.`;
    scrollTo(section);
    heading.focus({ preventScroll: true });
  });

  update();
})();
