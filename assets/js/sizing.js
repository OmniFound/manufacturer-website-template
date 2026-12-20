/*
 * Holmvent: the air conditioner size calculator, for guides/what-size-air-conditioner.html only.
 * site.js does the rest. No libraries.
 *
 * The page reads and works without this file: without scripts it shows a full reference table
 * (room sizes against the unit that covers them) in place of the calculator. With it, every change
 * to the form works out the cooling load, shows the working line by line, recommends the smallest
 * unit that covers it and draws the room to scale.
 *
 * The rule: 100 W of cooling per square metre for a typical UK room (a 2.4 m ceiling, average
 * insulation, some sun, two people), then the allowances below. The guide explains each one.
 * The HTML holds the result for the default room (a 5 m by 5 m bedroom), so the first screen
 * never waits for this file.
 *
 * Keyed to: [data-sizing] the form, [data-calc-result] the blue result, [data-calc-plan] the drawing,
 * [data-calc-sheet] the working table, [data-calc-status] the short summary read out on a change.
 */
(() => {
  const form = document.querySelector('[data-sizing]');
  if (!form) return;
  const resultBox = document.querySelector('[data-calc-result]');
  const planBox = document.querySelector('[data-calc-plan]');
  const sheet = document.querySelector('[data-calc-sheet]');
  const status = document.querySelector('[data-calc-status]');
  const caption = document.querySelector('[data-plan-caption]');

  /* The allowances. Change a number here and the working, the result and the drawing all follow. */
  const ALLOW = {
    perM2: 100,                 /* W of cooling for each m² of floor */
    ceiling: 2.4,               /* m, the ceiling height the rule assumes */
    sun: { shaded: -0.10, some: 0, big: 0.20 },
    insulation: { older: 0.15, average: 0, new: -0.10 },
    top: 0.10,                  /* top floor or under a roof */
    peopleIncluded: 2,          /* people the rule already allows for */
    perPerson: 100              /* W for each person after that */
  };
  const SUN = { shaded: 'Shaded', some: 'Some sun', big: 'Big windows, south or west' };
  const INSULATION = { older: 'Older home', average: 'Average', new: 'New build' };
  const ROOMS = {
    bedroom: { name: 'Bedroom', watts: () => 0, rule: () => 'no extra' },
    'living-room': { name: 'Living room', watts: () => 150, rule: () => 'TV and lamps, 150 W' },
    kitchen: { name: 'Kitchen', watts: () => 1000, rule: () => 'cooking and appliances, 1,000 W' },
    'home-office': { name: 'Home office', watts: () => 300, rule: () => 'computer and screens, 300 W' },
    office: { name: 'Office', watts: (r) => 150 * r.people, rule: (r) => `150 W a desk, ${r.people} ${r.people === 1 ? 'desk' : 'desks'}` },
    'meeting-room': { name: 'Meeting room', watts: () => 200, rule: () => 'screen, 200 W' },
    'comms-room': { name: 'Comms room', watts: (r) => Math.round(r.it * 1000), rule: () => 'the heat from the equipment' }
  };

  /* The units, smallest first. Indoor unit width and depth in metres, for the drawing. */
  const AERO = [
    { name: 'Aero 25', code: 'HV-AER-25', cool: 2.5, heat: 3.2, rooms: 'up to 25 m²', min: 0, max: 25, capacity: 25, w: 0.805, d: 0.194 },
    { name: 'Aero 35', code: 'HV-AER-35', cool: 3.5, heat: 4.0, rooms: '25 to 35 m²', min: 25, max: 35, capacity: 35, w: 0.805, d: 0.194 },
    { name: 'Aero 50', code: 'HV-AER-50', cool: 5.0, heat: 5.8, rooms: '35 to 50 m²', min: 35, max: 50, capacity: 50, w: 0.965, d: 0.215 },
    { name: 'Aero 70', code: 'HV-AER-70', cool: 7.0, heat: 8.0, rooms: '50 to 70 m²', min: 50, max: 70, capacity: 70, w: 1.08, d: 0.23 }
  ];
  const QUAD = [3.5, 5.0, 7.0, 10.0];
  const PRODUCT = '../aero-wall-mounted-air-conditioner.html';

  const num = (n, places = 1) => n.toLocaleString('en-GB', { minimumFractionDigits: places, maximumFractionDigits: places });
  const watts = (w) => `${w < 0 ? '−' : '+'}${Math.abs(w).toLocaleString('en-GB')} W`;
  const pct = (p) => `${p < 0 ? '−' : '+'}${Math.round(Math.abs(p) * 100)}% of the base load`;
  const round10 = (w) => Math.round(w / 10) * 10;
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  /* namedItem, not elements[name]: a field called "length" would otherwise read the form's own length. */
  const read = (name) => parseFloat(String(form.elements.namedItem(name).value).replace(',', '.'));

  /* The form, as numbers. Returns null while the room size is not filled in. */
  const room = () => {
    const data = new FormData(form);
    const byArea = data.get('measure') === 'area';
    let length = read('length'), width = read('width'), area = read('area');
    if (byArea) {
      if (!(area > 0)) return null;
      area = clamp(area, 1, 2500);
      length = width = Math.sqrt(area);
    } else {
      if (!(length > 0 && width > 0)) return null;
      length = clamp(length, 0.5, 50); width = clamp(width, 0.5, 50);
      area = length * width;
    }
    const height = read('height') > 0 ? clamp(read('height'), 1.8, 8) : ALLOW.ceiling;
    const people = read('people') >= 0 ? Math.round(clamp(read('people'), 0, 200)) : ALLOW.peopleIncluded;
    const it = read('it') >= 0 ? clamp(read('it'), 0, 100) : 0;
    return {
      byArea, length, width, area: Math.round(area * 10) / 10, height, people, it,
      type: ROOMS[data.get('room')] ? data.get('room') : 'bedroom',
      sun: SUN[data.get('sun')] ? data.get('sun') : 'some',
      insulation: INSULATION[data.get('insulation')] ? data.get('insulation') : 'average',
      top: data.get('top') === 'yes'
    };
  };

  /* The working: every line in watts, rounded to 10 W, so the lines add up to the total shown. */
  const work = (r) => {
    const base = Math.round(r.area * ALLOW.perM2);
    const ceiling = round10(base * (r.height / ALLOW.ceiling - 1));
    const sun = round10(base * ALLOW.sun[r.sun]);
    const insulation = round10(base * ALLOW.insulation[r.insulation]);
    const top = r.top ? round10(base * ALLOW.top) : 0;
    const people = Math.max(0, r.people - ALLOW.peopleIncluded) * ALLOW.perPerson;
    const use = ROOMS[r.type].watts(r);
    const total = Math.max(0, base + ceiling + sun + insulation + top + people + use);
    const kw = Math.ceil(total / 100) / 10;
    const size = r.byArea ? `${num(r.area)} m² floor area` : `${num(r.length)} × ${num(r.width)} m = ${num(r.area)} m²`;
    const rows = [
      ['Base load', size, `${ALLOW.perM2} W per m²`, `${base.toLocaleString('en-GB')} W`],
      ['Ceiling height', `${num(r.height, 2).replace(/0$/, '')} m`, r.height === ALLOW.ceiling ? 'standard is 2.4 m' : `in proportion to 2.4 m`, watts(ceiling)],
      ['Sun', SUN[r.sun], ALLOW.sun[r.sun] ? pct(ALLOW.sun[r.sun]) : 'no change', watts(sun)],
      ['Insulation', INSULATION[r.insulation], ALLOW.insulation[r.insulation] ? pct(ALLOW.insulation[r.insulation]) : 'no change', watts(insulation)],
      ['Top floor or under a roof', r.top ? 'Yes' : 'No', r.top ? pct(ALLOW.top) : 'no change', watts(top)],
      ['People', String(r.people), `100 W each after the first ${ALLOW.peopleIncluded}`, watts(people)],
      ['Room use', ROOMS[r.type].name, ROOMS[r.type].rule(r), watts(use)]
    ];
    if (r.type === 'comms-room') rows[6][1] = `Comms room, ${num(r.it)} kW of equipment`;
    return { base, total, kw, rows };
  };

  /* The smallest unit that covers the load: an Aero up to 7 kW, then a ceiling cassette or a ducted unit, then more than one. */
  const pick = (kw, r) => {
    const aero = AERO.find((m) => m.cool >= kw);
    const twin = r.type === 'comms-room' ? ' In a comms room, fit two, each able to carry the whole load, so one keeps running if the other stops.' : '';
    if (aero) {
      /* Say so when the room needs a different size from the one its floor area suggests. */
      let size = ` It suits rooms of ${aero.rooms}.`;
      if (r.type === 'comms-room') size = '';
      else if (r.area <= aero.min) size = ` This room needs more than its floor area alone suggests: see the working below.`;
      else if (r.area > aero.max) size = ` This room needs less than its floor area alone suggests: see the working below.`;
      return {
        kind: 'wall', model: aero, name: aero.name, code: aero.code,
        spec: `${num(aero.cool)} kW cooling, ${num(aero.heat)} kW heating`,
        why: `The smallest Aero that covers ${num(kw)} kW.${size}${twin}`,
        href: `${PRODUCT}?capacity=${aero.capacity}`, cta: `See the ${aero.name}`
      };
    }
    if (kw <= 10) {
      return {
        kind: 'cassette', count: 1, name: 'Quad 100', code: 'Ceiling cassette',
        spec: '10.0 kW cooling',
        why: `Above 7 kW a wall-mounted unit is too small. A Quad 100 ceiling cassette covers ${num(kw)} kW, or a Duct 100 where there is a ceiling void.${twin}`,
        href: '../ceiling-cassettes.html', cta: 'See the ceiling cassettes'
      };
    }
    if (kw <= 12.5) {
      return {
        kind: 'duct', count: 1, name: 'Duct 125', code: 'Ducted unit',
        spec: '12.5 kW cooling',
        why: `A Duct 125 in the ceiling void covers ${num(kw)} kW, with grilles to spread the air. Two Quad cassettes are the other way to do it.${twin}`,
        href: '../ducted-units.html', cta: 'See the ducted units'
      };
    }
    let count = Math.ceil(kw / 10), size = QUAD.find((q) => q * count >= kw);
    while (!size) { count += 1; size = QUAD.find((q) => q * count >= kw); }
    return {
      kind: 'cassette', count, name: `${count} × Quad ${size * 10}`, code: 'Ceiling cassettes',
      spec: `${num(size * count)} kW cooling in total`,
      why: `A load this size needs more than one unit. ${count} Quad ${size * 10} cassettes cover ${num(kw)} kW; your installer lays them out after a survey.${twin}`,
      href: '../ceiling-cassettes.html', cta: 'See the ceiling cassettes'
    };
  };

  /* ---------- The blue result ---------- */
  const showResult = (w, rec) => {
    resultBox.classList.remove('is-waiting');
    resultBox.innerHTML = `
            <p class="calc__label">Cooling load</p>
            <p class="calc__load"><data value="${w.kw}">${num(w.kw)}</data><span class="unit">kW</span></p>
            <p class="calc__watts">${w.total.toLocaleString('en-GB')} W, rounded up to the next 0.1 kW</p>
            <div class="calc__rec">
              <p class="calc__label">Recommended</p>
              <p class="calc__model">${rec.name}<span class="calc__code">${rec.code}</span></p>
              <p class="calc__spec">${rec.spec}</p>
              <p class="calc__why">${rec.why}</p>
              <a class="button button--white" href="${rec.href}">${rec.cta}</a>
            </div>
            <p class="calc__note">A guide, not a quote. An approved installer surveys the room before fitting. <a href="../find-an-installer.html">Find an installer</a></p>`;
  };
  const showWaiting = () => {
    resultBox.classList.add('is-waiting');
    resultBox.innerHTML = `
            <p class="calc__label">Cooling load</p>
            <p class="calc__wait">Enter the room's length and width, or its floor area, to see the size.</p>`;
  };

  /* ---------- The working ---------- */
  const showWorking = (w) => {
    sheet.innerHTML = `
              <caption>How the ${num(w.kw)} kW was worked out</caption>
              <thead><tr><th scope="col">Item</th><th scope="col">Your room</th><th scope="col">Allowance</th><th scope="col">Load</th></tr></thead>
              <tbody>
                ${w.rows.map((row) => `<tr><th scope="row">${row[0]}</th><td>${row[1]}</td><td>${row[2]}</td><td>${row[3]}</td></tr>`).join('\n                ')}
              </tbody>
              <tfoot><tr><th scope="row">Cooling load</th><td></td><td>rounded up to the next 0.1 kW</td><td>${w.total.toLocaleString('en-GB')} W, ${num(w.kw)} kW</td></tr></tfoot>`;
  };

  /* ---------- The drawing: the room to scale, with its dimensions, a window, a door and the unit ---------- */
  const VW = 640, VH = 560;
  const BOX = { x: 104, y: 96, w: 476, h: 344 };
  const pctX = (x) => `${(x / VW * 100).toFixed(2)}%`;
  const pctY = (y) => `${(y / VH * 100).toFixed(2)}%`;
  const f = (n) => n.toFixed(1);

  const drawPlan = (r, rec) => {
    const s = Math.min(BOX.w / r.length, BOX.h / r.width, 110);
    const L = r.length * s, W = r.width * s;
    const x0 = BOX.x + (BOX.w - L) / 2, y0 = BOX.y + (BOX.h - W) / 2, x1 = x0 + L, y1 = y0 + W, xc = (x0 + x1) / 2;
    const parts = [];
    const labels = [];

    parts.push(`<rect class="plan__floor" x="${f(x0)}" y="${f(y0)}" width="${f(L)}" height="${f(W)}"/>`);

    /* Window on the lower wall: wider for a sunnier room. */
    const ww = Math.max(L * { shaded: 0.25, some: 0.4, big: 0.72 }[r.sun], 18);
    const wx0 = xc - ww / 2, wx1 = xc + ww / 2;
    /* Door on the left wall, opening into the room, if the wall is long enough. */
    const dw = 0.82 * s, dy0 = y0 + 0.3 * s;
    const door = r.width >= 1.8 && dw >= 14;

    parts.push(`<rect class="plan__wall" x="${f(x0)}" y="${f(y0)}" width="${f(L)}" height="${f(W)}"/>`);
    parts.push(`<rect class="plan__gap" x="${f(wx0)}" y="${f(y1 - 7)}" width="${f(ww)}" height="14"/>`);
    parts.push(`<path class="plan__glass" d="M${f(wx0)} ${f(y1 - 4.5)}H${f(wx1)}M${f(wx0)} ${f(y1)}H${f(wx1)}M${f(wx0)} ${f(y1 + 4.5)}H${f(wx1)}M${f(wx0)} ${f(y1 - 7)}V${f(y1 + 7)}M${f(wx1)} ${f(y1 - 7)}V${f(y1 + 7)}"/>`);
    if (door) {
      parts.push(`<rect class="plan__gap" x="${f(x0 - 7)}" y="${f(dy0)}" width="14" height="${f(dw)}"/>`);
      parts.push(`<path class="plan__door" d="M${f(x0)} ${f(dy0)}H${f(x0 + dw)}M${f(x0 + dw)} ${f(dy0)}A${f(dw)} ${f(dw)} 0 0 1 ${f(x0)} ${f(dy0 + dw)}"/>`);
    }
    labels.push(`<span class="plan__note" style="left: ${pctX(xc)}; top: ${pctY(y1 + 22)}">${r.sun === 'big' ? 'Big windows, south or west' : r.sun === 'shaded' ? 'Window, shaded' : 'Window, some sun'}</span>`);

    /* The unit: a wall-mounted Aero on the wall opposite the window, or cassettes in the ceiling, or a ducted unit in the void. */
    if (rec.kind === 'wall') {
      const uw = Math.max(rec.model.w * s, 22), ud = Math.max(rec.model.d * s, 7);
      const uy = y0 + 4.5;
      const reach = Math.min(W * 0.42, 3.2 * s), spread = Math.min(L * 0.34, reach * 0.9);
      parts.push(`<path class="plan__air" d="M${f(xc)} ${f(uy + ud)}L${f(xc - spread)} ${f(uy + ud + reach)}M${f(xc)} ${f(uy + ud)}V${f(uy + ud + reach)}M${f(xc)} ${f(uy + ud)}L${f(xc + spread)} ${f(uy + ud + reach)}"/>`);
      parts.push(`<rect class="plan__unit" x="${f(xc - uw / 2)}" y="${f(uy)}" width="${f(uw)}" height="${f(ud)}"/>`);
      labels.push(`<span class="plan__tag" style="left: ${pctX(xc + uw / 2 + 8)}; top: ${pctY(uy + ud / 2)}">${rec.name}</span>`);
    } else if (rec.kind === 'cassette') {
      const n = rec.count, cs = Math.max(0.84 * s, 16);
      for (let i = 0; i < n; i += 1) {
        const cx = x0 + (L * (i + 1)) / (n + 1), cy = y0 + W * 0.36;
        const t = cs * 0.9;
        parts.push(`<path class="plan__air" d="M${f(cx)} ${f(cy - cs / 2)}V${f(cy - cs / 2 - t)}M${f(cx)} ${f(cy + cs / 2)}V${f(cy + cs / 2 + t)}M${f(cx - cs / 2)} ${f(cy)}H${f(cx - cs / 2 - t)}M${f(cx + cs / 2)} ${f(cy)}H${f(cx + cs / 2 + t)}"/>`);
        parts.push(`<rect class="plan__unit plan__unit--ceiling" x="${f(cx - cs / 2)}" y="${f(cy - cs / 2)}" width="${f(cs)}" height="${f(cs)}"/>`);
        parts.push(`<rect class="plan__grille" x="${f(cx - cs / 4)}" y="${f(cy - cs / 4)}" width="${f(cs / 2)}" height="${f(cs / 2)}"/>`);
      }
      labels.push(`<span class="plan__tag" style="left: ${pctX(x0 + L / (n + 1) + Math.max(0.84 * s, 16) / 2 + 8)}; top: ${pctY(y0 + W * 0.36 - Math.max(0.84 * s, 16) / 2 - 10)}">${rec.name}, in the ceiling</span>`);
    } else {
      const dl = Math.min(1.3 * s, L * 0.5), dd = Math.max(0.55 * s, 10);
      const dy = y0 + 10;
      parts.push(`<rect class="plan__unit plan__unit--hidden" x="${f(xc - dl / 2)}" y="${f(dy)}" width="${f(dl)}" height="${f(dd)}"/>`);
      [0.3, 0.7].forEach((k) => {
        const gx = x0 + L * k, gy = y0 + W * 0.42, g = Math.max(0.5 * s, 10);
        parts.push(`<path class="plan__duct" d="M${f(xc + (k < 0.5 ? -dl / 4 : dl / 4))} ${f(dy + dd)}L${f(gx)} ${f(gy - g / 2)}"/>`);
        parts.push(`<rect class="plan__grille plan__grille--duct" x="${f(gx - g / 2)}" y="${f(gy - g / 2)}" width="${f(g)}" height="${f(g)}"/>`);
      });
      labels.push(`<span class="plan__tag" style="left: ${pctX(xc + dl / 2 + 8)}; top: ${pctY(dy + dd / 2)}">${rec.name}, in the ceiling void</span>`);
    }

    /* Dimension lines, as on the product drawings: extension lines, the line, a slash at each end. */
    const ty = y0 - 36, lx = x0 - 36;
    parts.push(`<path class="dim__ext" d="M${f(x0)} ${f(y0 - 10)}V${f(y0 - 54)}M${f(x1)} ${f(y0 - 10)}V${f(y0 - 54)}M${f(x0 - 10)} ${f(y0)}H${f(x0 - 54)}M${f(x0 - 10)} ${f(y1)}H${f(x0 - 54)}"/>`);
    parts.push(`<path class="dim__line" pathLength="1" d="M${f(x0)} ${f(ty)}H${f(x1)}"/>`);
    parts.push(`<path class="dim__line" pathLength="1" d="M${f(lx)} ${f(y0)}V${f(y1)}"/>`);
    parts.push(`<path class="dim__tick" d="M${f(x0 - 9)} ${f(ty + 9)}l18 -18M${f(x1 - 9)} ${f(ty + 9)}l18 -18M${f(lx - 9)} ${f(y0 + 9)}l18 -18M${f(lx - 9)} ${f(y1 + 9)}l18 -18"/>`);
    const side = r.byArea ? 'about ' : '';
    labels.push(`<span class="dim-label" style="left: ${pctX(xc)}; top: ${pctY(ty)}">${side}${num(r.length)} m</span>`);
    labels.push(`<span class="dim-label dim-label--v" style="left: ${pctX(lx)}; top: ${pctY((y0 + y1) / 2)}">${side}${num(r.width)} m</span>`);

    /* The area and the room, in the middle of the floor. */
    labels.push(`<span class="plan__area" style="left: ${pctX(xc)}; top: ${pctY(y0 + W * (rec.kind === 'wall' ? 0.7 : 0.74))}"><span class="plan__m2">${num(r.area)} m²</span><span class="plan__room">${ROOMS[r.type].name}, ceiling ${num(r.height, 2).replace(/0$/, '')} m</span></span>`);

    /* A scale bar, so the drawing reads to scale at any size: the largest round length that fits. */
    const bar = [10, 5, 2, 1, 0.5].find((m) => m * s <= 150) || 0.5;
    const bx = BOX.x - 40, by = VH - 34, bw = bar * s;
    parts.push(`<rect class="plan__bar plan__bar--solid" x="${f(bx)}" y="${f(by)}" width="${f(bw / 2)}" height="6"/><rect class="plan__bar" x="${f(bx + bw / 2)}" y="${f(by)}" width="${f(bw / 2)}" height="6"/>`);
    labels.push(`<span class="plan__scale" style="left: ${pctX(bx + bw + 10)}; top: ${pctY(by + 3)}">${num(bar, bar < 1 ? 1 : 0)} m</span>`);

    const title = `Plan of ${r.byArea ? `a ${num(r.area)} m² ` : `a ${num(r.length)} m by ${num(r.width)} m `}${ROOMS[r.type].name.toLowerCase()}, drawn to scale, with ${rec.kind === 'wall' ? `an ${rec.name} on the wall opposite the window` : `${rec.name} ${rec.kind === 'duct' ? 'in the ceiling void' : 'in the ceiling'}`}`;
    planBox.innerHTML = `
              <svg class="dims plan" viewBox="0 0 ${VW} ${VH}" role="img" aria-labelledby="plan-title" focusable="false">
                <title id="plan-title">${title}</title>
                ${parts.join('\n                ')}
              </svg>
              ${labels.join('\n              ')}`;
    if (caption) caption.textContent = r.byArea ? `${ROOMS[r.type].name}, drawn to scale as a square of the same floor area` : `${ROOMS[r.type].name}, drawn to scale from your measurements`;
  };

  /* ---------- Putting it together ---------- */
  let sayTimer = 0;
  const update = (announce) => {
    const data = new FormData(form);
    const byArea = data.get('measure') === 'area';
    form.querySelectorAll('[data-measure]').forEach((el) => {
      const on = el.dataset.measure === (byArea ? 'area' : 'sides');
      el.hidden = !on;
      el.querySelectorAll('input').forEach((input) => { input.disabled = !on; });
    });
    const comms = data.get('room') === 'comms-room';
    form.querySelectorAll('[data-it]').forEach((el) => {
      el.hidden = !comms;
      el.querySelectorAll('input').forEach((input) => { input.disabled = !comms; });
    });

    const r = room();
    /* While the size is missing, the drawing and the working fade back: they still show the last room. */
    document.querySelectorAll('[data-calc-plan], [data-calc-sheet]').forEach((el) => el.classList.toggle('is-stale', !r));
    if (!r) { showWaiting(); return; }
    const w = work(r);
    const rec = pick(w.kw, r);
    showResult(w, rec);
    showWorking(w);
    drawPlan(r, rec);

    if (announce && status) {
      window.clearTimeout(sayTimer);
      sayTimer = window.setTimeout(() => { status.textContent = `Cooling load ${num(w.kw)} kW. Recommended: ${rec.name}.`; }, 700);
    }
  };

  /* The address keeps the room, so a calculation can be shared or bookmarked. The canonical stays the same. */
  const remember = () => {
    const url = new URL(window.location.href);
    const data = new FormData(form);
    ['measure', 'length', 'width', 'area', 'height', 'people', 'room', 'it', 'sun', 'insulation', 'top'].forEach((key) => {
      const value = data.get(key);
      if (value === null || value === '') url.searchParams.delete(key); else url.searchParams.set(key, value);
    });
    window.history.replaceState(null, '', url);
  };

  /* A link with the room in its address (such as the worked example's) opens the calculator on that room. */
  const params = new URLSearchParams(window.location.search);
  params.forEach((value, key) => {
    const field = form.elements.namedItem(key);
    if (!field) return;
    if (field instanceof RadioNodeList) field.value = value;
    else if (field.type === 'checkbox') field.checked = value === field.value;
    else field.value = value;
  });

  form.addEventListener('input', () => { update(true); remember(); });
  form.addEventListener('change', () => { update(true); remember(); });
  form.addEventListener('submit', (event) => { event.preventDefault(); update(true); });
  update(false);
})();
