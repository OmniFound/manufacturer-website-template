/*
 * Holmvent: the installer finder, for find-an-installer.html only. site.js does the rest.
 * No libraries. The page reads and works without this file: the form sends the postcode to the
 * same page, which lists the approved installers around Leeds, so there is always a full list.
 *
 * On a live site the server reads ?postcode= and lists the nearest installers in the HTML.
 * In this demo the script does it in the browser, from the small set of made-up installers below.
 * Every phone number is in a range set aside for drama, so none of them rings a real business.
 *
 * Keyed to: [data-finder] the search form, [data-results] the list, [data-map] the map,
 * [data-filters] the filters, [data-none] and [data-empty] the two "nothing found" messages,
 * [data-results-title] the heading and [data-results-status] the count, read out when it changes.
 */
(() => {
  const finder = document.querySelector('[data-finder]');
  const list = document.querySelector('[data-results]');
  const mapBox = document.querySelector('[data-map]');
  if (!finder || !list || !mapBox) return;

  /* data:start */
  const INSTALLERS = {
    'hv-i-0218': { name: 'Holbeck Air Conditioning', town: 'Leeds', district: 'LS11', phone: '01632 960 214', since: 2009, for: 'both', fits: ['wall', 'cassette', 'ducted', 'multi'] },
    'hv-i-0377': { name: 'Marlowe Air Systems', town: 'Pudsey', district: 'LS28', phone: '01632 960 377', since: 2016, for: 'homes', fits: ['wall', 'multi', 'home'] },
    'hv-i-0153': { name: 'Oldroyd Cooling', town: 'Morley', district: 'LS27', phone: '01632 960 153', since: 2006, for: 'businesses', fits: ['wall', 'cassette', 'ducted'] },
    'hv-i-0491': { name: 'Brightmore Mechanical', town: 'Rothwell', district: 'LS26', phone: '01632 960 491', since: 2019, for: 'both', fits: ['wall', 'cassette', 'multi', 'home'] },
    'hv-i-0266': { name: 'Hollins and Webb', town: 'Horsforth', district: 'LS18', phone: '01632 960 266', since: 2012, for: 'homes', fits: ['wall', 'multi', 'home'] },
    'hv-i-0532': { name: 'Garside Refrigeration', town: 'Garforth', district: 'LS25', phone: '01632 960 532', since: 2021, for: 'businesses', fits: ['cassette', 'ducted', 'multi'] },
    'hv-i-0408': { name: 'Pennock Air Conditioning', town: 'Otley', district: 'LS21', phone: '01632 960 408', since: 2017, for: 'homes', fits: ['wall', 'multi', 'home'] },
    'hv-i-0119': { name: 'Stannard Building Services', town: 'Wetherby', district: 'LS22', phone: '01632 960 119', since: 2004, for: 'businesses', fits: ['wall', 'cassette', 'ducted', 'multi'] },

    'hv-i-0042': { name: 'Moorcroft Air Conditioning', town: 'Sheffield', district: 'S9', phone: '0114 496 0042', since: 1999, for: 'both', fits: ['wall', 'cassette', 'ducted', 'multi'] },
    'hv-i-0187': { name: 'Ridley Climate', town: 'Sheffield', district: 'S11', phone: '0114 496 0187', since: 2011, for: 'homes', fits: ['wall', 'multi', 'home'] },
    'hv-i-0221': { name: 'Loxley Heat Pumps', town: 'Sheffield', district: 'S6', phone: '0114 496 0221', since: 2010, for: 'homes', fits: ['wall', 'home'] },
    'hv-i-0305': { name: 'Thorne Air', town: 'Rotherham', district: 'S60', phone: '0114 496 0305', since: 2014, for: 'both', fits: ['wall', 'cassette', 'multi'] },
    'hv-i-0350': { name: 'Ashdown Heating and Cooling', town: 'Dronfield', district: 'S18', phone: '0114 496 0350', since: 2015, for: 'homes', fits: ['wall', 'multi', 'home'] },
    'hv-i-0466': { name: 'Pellow Mechanical', town: 'Chesterfield', district: 'S41', phone: '0114 496 0466', since: 2018, for: 'businesses', fits: ['wall', 'cassette', 'ducted', 'multi'] },
    'hv-i-0128': { name: 'Blakey Air Systems', town: 'Barnsley', district: 'S70', phone: '0114 496 0128', since: 2005, for: 'businesses', fits: ['wall', 'cassette', 'ducted'] },

    'hv-i-0161': { name: 'Dacre Building Services', town: 'Harrogate', district: 'HG1', phone: '01632 960 161', since: 2007, for: 'businesses', fits: ['wall', 'cassette', 'ducted', 'multi'] },
    'hv-i-0274': { name: 'Wetherell Air', town: 'Harrogate', district: 'HG2', phone: '01632 960 274', since: 2013, for: 'homes', fits: ['wall', 'multi', 'home'] },
    'hv-i-0390': { name: 'Kearsley Cooling', town: 'Knaresborough', district: 'HG5', phone: '01632 960 390', since: 2016, for: 'both', fits: ['wall', 'cassette', 'multi', 'home'] },
    'hv-i-0512': { name: 'Ellwood and Hart', town: 'Ripon', district: 'HG4', phone: '01632 960 512', since: 2020, for: 'homes', fits: ['wall', 'multi', 'home'] },
    'hv-i-0233': { name: 'Sowerby Air Systems', town: 'Pateley Bridge', district: 'HG3', phone: '01632 960 233', since: 2012, for: 'homes', fits: ['wall', 'home'] },

    'hv-i-0315': { name: 'Garnett Air Conditioning', town: 'York', district: 'YO10', phone: '01632 960 315', since: 2014, for: 'both', fits: ['wall', 'cassette', 'multi', 'home'] },
    'hv-i-0448': { name: 'Tadman Heat Pumps', town: 'York', district: 'YO30', phone: '01632 960 448', since: 2018, for: 'homes', fits: ['wall', 'multi', 'home'] },
    'hv-i-0199': { name: 'Lindley Mechanical', town: 'York', district: 'YO26', phone: '01632 960 199', since: 2008, for: 'businesses', fits: ['wall', 'cassette', 'ducted', 'multi'] },
    'hv-i-0527': { name: 'Coates Air', town: 'Pocklington', district: 'YO42', phone: '01632 960 527', since: 2021, for: 'homes', fits: ['wall', 'home'] },
    'hv-i-0284': { name: 'Harker Building Services', town: 'Selby', district: 'YO8', phone: '01632 960 284', since: 2011, for: 'businesses', fits: ['wall', 'cassette', 'ducted', 'multi'] },
    'hv-i-0362': { name: 'Fairbrother Climate', town: 'Malton', district: 'YO17', phone: '01632 960 362', since: 2015, for: 'both', fits: ['wall', 'cassette', 'multi', 'home'] },

    'hv-i-0081': { name: 'Brierley Air Conditioning', town: 'Manchester', district: 'M4', phone: '01632 960 081', since: 2002, for: 'businesses', fits: ['wall', 'cassette', 'ducted', 'multi'] },
    'hv-i-0256': { name: 'Holt and Bramwell', town: 'Salford', district: 'M5', phone: '01632 960 256', since: 2010, for: 'both', fits: ['wall', 'cassette', 'multi'] },
    'hv-i-0339': { name: 'Platt Mechanical', town: 'Manchester', district: 'M11', phone: '01632 960 339', since: 2013, for: 'businesses', fits: ['cassette', 'ducted', 'multi'] },
    'hv-i-0545': { name: 'Tattersall Cooling', town: 'Stretford', district: 'M32', phone: '01632 960 545', since: 2022, for: 'homes', fits: ['wall', 'home'] },
    'hv-i-0174': { name: 'Greenhalgh Air Systems', town: 'Prestwich', district: 'M25', phone: '01632 960 174', since: 2008, for: 'both', fits: ['wall', 'cassette', 'ducted', 'multi', 'home'] },
    'hv-i-0413': { name: 'Kenyon Heat Pumps', town: 'Manchester', district: 'M20', phone: '01632 960 413', since: 2017, for: 'homes', fits: ['wall', 'multi', 'home'] },
    'hv-i-0207': { name: 'Hulme and Kay', town: 'Denton', district: 'M34', phone: '01632 960 207', since: 2009, for: 'both', fits: ['wall', 'cassette', 'multi', 'home'] },
    'hv-i-0478': { name: 'Ashworth Climate', town: 'Sale', district: 'M33', phone: '01632 960 478', since: 2019, for: 'homes', fits: ['wall', 'multi', 'home'] }
  };

  /* Each area: where the search centres, and each installer's distance in miles and bearing in degrees from there. */
  const AREAS = {
    leeds: { name: 'Leeds', centre: 'LS1', near: [['hv-i-0218', 1.4, 200], ['hv-i-0377', 4.6, 268], ['hv-i-0153', 5.1, 222], ['hv-i-0491', 5.4, 140], ['hv-i-0266', 5.8, 318], ['hv-i-0532', 7.2, 98], ['hv-i-0408', 9.6, 334], ['hv-i-0119', 11.8, 42]] },
    sheffield: { name: 'Sheffield', centre: 'S1', near: [['hv-i-0187', 2.0, 235], ['hv-i-0042', 2.3, 60], ['hv-i-0221', 3.1, 300], ['hv-i-0305', 5.9, 74], ['hv-i-0350', 6.4, 192], ['hv-i-0466', 11.4, 172], ['hv-i-0128', 12.1, 345]] },
    harrogate: { name: 'Harrogate', centre: 'HG1', near: [['hv-i-0161', 0.6, 330], ['hv-i-0274', 1.1, 170], ['hv-i-0390', 3.2, 80], ['hv-i-0119', 8.2, 140], ['hv-i-0512', 10.8, 352], ['hv-i-0266', 11.2, 205], ['hv-i-0233', 11.5, 296]] },
    york: { name: 'York', centre: 'YO1', near: [['hv-i-0315', 1.6, 150], ['hv-i-0448', 2.4, 330], ['hv-i-0199', 2.9, 268], ['hv-i-0119', 12.4, 250], ['hv-i-0527', 12.6, 112], ['hv-i-0284', 13.2, 192], ['hv-i-0362', 16.9, 38]] },
    manchester: { name: 'Manchester', centre: 'M1', near: [['hv-i-0081', 0.8, 40], ['hv-i-0256', 2.1, 280], ['hv-i-0339', 2.9, 95], ['hv-i-0545', 3.8, 238], ['hv-i-0174', 4.4, 340], ['hv-i-0413', 5.2, 188], ['hv-i-0207', 5.6, 118], ['hv-i-0478', 6.0, 214]] }
  };

  /* Towns people type, and the postcode areas, that open each list. */
  const TOWNS = {
    leeds: 'leeds', horsforth: 'leeds', pudsey: 'leeds', morley: 'leeds', rothwell: 'leeds', garforth: 'leeds', otley: 'leeds', wetherby: 'leeds',
    sheffield: 'sheffield', rotherham: 'sheffield', dronfield: 'sheffield', chesterfield: 'sheffield', barnsley: 'sheffield',
    harrogate: 'harrogate', knaresborough: 'harrogate', ripon: 'harrogate', 'pateley bridge': 'harrogate',
    york: 'york', selby: 'york', malton: 'york', pocklington: 'york',
    manchester: 'manchester', salford: 'manchester', stretford: 'manchester', sale: 'manchester', prestwich: 'manchester', denton: 'manchester'
  };
  const POSTCODE_AREAS = { LS: 'leeds', S: 'sheffield', HG: 'harrogate', YO: 'york', M: 'manchester' };
  /* data:end */

  const FITS = { wall: 'Wall-mounted', cassette: 'Ceiling cassettes', ducted: 'Ducted', multi: 'Multi-split', home: 'Heat pumps for homes' };
  const FOR = { both: 'Homes and businesses', homes: 'Homes', businesses: 'Businesses' };
  const THIS_YEAR = 2026;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const title = document.querySelector('[data-results-title]');
  const status = document.querySelector('[data-results-status]');
  const filters = document.querySelector('[data-filters]');
  const none = document.querySelector('[data-none]');
  const empty = document.querySelector('[data-empty]');
  const body = document.querySelector('[data-results-body]');
  const intro = document.querySelector('[data-results-intro]');
  const field = finder.querySelector('input[name="postcode"]');

  const pad = (n) => String(n).padStart(2, '0');
  const tel = (phone) => '+44' + phone.replace(/\s/g, '').slice(1);
  const esc = (text) => String(text).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* Which list a search opens: a town by name, else the letters at the start of a postcode. */
  const areaFor = (raw) => {
    const words = raw.trim().replace(/[.,]+$/, '').replace(/\s+/g, ' ').toLowerCase();
    if (TOWNS[words]) return TOWNS[words];
    const outward = words.toUpperCase().replace(/\s/g, '').match(/^([A-Z]{1,2})(\d|$)/);
    return outward && POSTCODE_AREAS[outward[1]] ? POSTCODE_AREAS[outward[1]] : null;
  };
  /* How the search reads back: a postcode in capitals, a town as the area's own name. */
  const labelFor = (raw, key) => {
    const text = raw.trim().replace(/\s+/g, ' ');
    if (TOWNS[text.toLowerCase()]) return text.replace(/\b\w/g, (c) => c.toUpperCase());
    return text.toUpperCase() === AREAS[key].centre ? AREAS[key].name : `${text.toUpperCase()}, ${AREAS[key].name}`;
  };

  /* One installer in the list. The same markup is in the page for Leeds, so the page reads without the script. */
  const row = (entry, n) => {
    const it = entry.installer;
    return `<li class="result" id="${it.id}" data-installer="${it.id}">
            <span class="result__pin" aria-hidden="true">${pad(n)}</span>
            <div class="result__main">
              <h3 class="result__name h3">${esc(it.name)}</h3>
              <p class="result__where">${esc(it.town)} ${it.district}</p>
              <ul class="result__fits" role="list" aria-label="Fits">${it.fits.map((f) => `<li>${FITS[f]}</li>`).join('')}</ul>
              <dl class="result__facts">
                <div><dt>Works for</dt><dd>${FOR[it.for]}</dd></div>
                <div><dt>Approved</dt><dd>since ${it.since}, ${THIS_YEAR - it.since} years</dd></div>
                <div><dt>Installer no.</dt><dd class="mono">${it.id.toUpperCase()}</dd></div>
              </dl>
            </div>
            <div class="result__contact">
              <p class="result__distance"><data value="${entry.miles}">${entry.miles.toFixed(1)}</data><span class="unit">miles</span></p>
              <a class="result__phone" href="tel:${tel(it.phone)}"><span class="visually-hidden">Call ${esc(it.name)} on </span>${it.phone}</a>
              <a class="button button--small" href="request-a-quote.html?installer=${it.id}">Ask for a quote<span class="visually-hidden"> from ${esc(it.name)}</span></a>
            </div>
          </li>`;
  };

  /*
   * The map: a schematic, not geography. The searched place is the centre; each installer sits on
   * its real bearing, and its distance is drawn on a square-root scale so close ones do not pile
   * onto the centre. Rings mark the distances, labelled in the widest gap between pins.
   */
  const SIZE = 600, C = 300, R = 246, PIN = 21;
  const plot = (entries) => {
    const far = Math.max(...entries.map((e) => e.miles), 1);
    const reach = [5, 10, 15, 20, 25, 30].find((r) => r >= far) || 30;
    const rings = { 5: [1, 2, 5], 10: [2, 5, 10], 15: [2, 5, 10, 15], 20: [2, 5, 10, 20], 25: [5, 10, 25], 30: [5, 10, 20, 30] }[reach];
    const radius = (miles) => R * Math.sqrt(miles / reach);
    const rad = (deg) => (deg * Math.PI) / 180;

    /* Where each pin goes, nudged outwards if it would sit on another pin or on the centre mark. */
    const placed = [];
    entries.forEach((e) => {
      let r = Math.max(radius(e.miles), 50);
      let x, y, tries = 0;
      do {
        x = C + r * Math.sin(rad(e.bearing));
        y = C - r * Math.cos(rad(e.bearing));
        r += 6; tries += 1;
      } while (tries < 30 && placed.some((p) => Math.abs(p.x - x) < PIN * 2 + 4 && Math.abs(p.y - y) < PIN * 2 + 4));
      placed.push({ x, y, e });
    });

    /* The widest gap between pins, for the ring labels and the name of the centre. */
    const bearings = entries.map((e) => e.bearing).sort((a, b) => a - b);
    let gap = 0, label = 135;
    bearings.forEach((b, i) => {
      const next = i === bearings.length - 1 ? bearings[0] + 360 : bearings[i + 1];
      if (next - b > gap) { gap = next - b; label = (b + (next - b) / 2) % 360; }
    });
    const lx = Math.sin(rad(label)), ly = -Math.cos(rad(label));
    const anchor = lx > 0.3 ? 'start' : lx < -0.3 ? 'end' : 'middle';

    const ringMarks = rings.map((r) => {
      const rr = radius(r);
      return `<circle class="ln ln--fine f-map__ring" cx="${C}" cy="${C}" r="${rr.toFixed(1)}"/>` +
        `<text class="f-map__ring-label" x="${(C + (rr + 4) * lx).toFixed(1)}" y="${(C + (rr + 4) * ly + 4).toFixed(1)}" text-anchor="${anchor}">${r} mi</text>`;
    }).join('');

    const pins = placed.map((p, i) => `<g class="f-map__pin" data-pin="${p.e.installer.id}" transform="translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})"><rect x="-${PIN}" y="-${PIN}" width="${PIN * 2}" height="${PIN * 2}"/><text y="6">${pad(i + 1)}</text></g>`).join('');

    return { reach, ringMarks, pins, placed, lx, ly, anchor };
  };

  const drawMap = (area, entries) => {
    const m = plot(entries);
    const cx = (C + 26 * m.lx).toFixed(1), cy = (C + 26 * m.ly + 4).toFixed(1);
    mapBox.querySelector('[data-map-plot]').innerHTML =
      `<svg class="drawing f-map__svg" viewBox="0 0 ${SIZE} ${SIZE}" role="img" aria-labelledby="map-title" focusable="false">
              <title id="map-title">Schematic map of the ${entries.length} approved installers listed around ${area.name}, numbered as in the list</title>
              <circle class="f-map__scope" cx="${C}" cy="${C}" r="${R}"/>
              <path class="ln ln--fine f-map__axis" d="M${C} 18V${SIZE - 18}M18 ${C}H${SIZE - 18}"/>
              ${m.ringMarks}
              <path class="ln f-map__north" d="M${SIZE - 26} ${SIZE - 50}V${SIZE - 16}M${SIZE - 33} ${SIZE - 40}L${SIZE - 26} ${SIZE - 50}L${SIZE - 19} ${SIZE - 40}"/>
              <text class="f-map__ring-label" x="${SIZE - 26}" y="${SIZE - 58}" text-anchor="middle">N</text>
              <path class="f-map__reach" d="M${C} ${C}L${C} ${C}" pathLength="1"/>
              <rect class="f-map__centre" x="${C - 8}" y="${C - 8}" width="16" height="16"/>
              <path class="ln ln--fine" d="M${C - 14} ${C}H${C + 14}M${C} ${C - 14}V${C + 14}"/>
              <text class="f-map__centre-label" x="${cx}" y="${cy}" text-anchor="${m.anchor}">${area.name} ${area.centre}</text>
              ${m.pins}
              <text class="f-map__reach-label" x="${C}" y="${C}" text-anchor="middle"></text>
            </svg>`;
    mapBox.querySelector('[data-map-label]').textContent = `Installers around ${area.name} ${area.centre}, schematic, in miles`;
    return m.placed;
  };

  /* State: the area searched, what was typed, and the filters. */
  let areaKey = 'leeds';
  let typed = 'Leeds';
  let placed = [];

  const chosen = () => {
    if (!filters) return { fits: [], for: 'all' };
    const data = new FormData(filters);
    return { fits: data.getAll('fits'), for: data.get('for') || 'all' };
  };

  const entriesFor = (key) => AREAS[key].near
    .map(([id, miles, bearing]) => ({ installer: { id, ...INSTALLERS[id] }, miles, bearing }))
    .sort((a, b) => a.miles - b.miles);

  const say = (text) => { if (status) status.textContent = text; };

  const show = () => {
    const area = AREAS[areaKey];
    const want = chosen();
    const all = entriesFor(areaKey);
    const shown = all.filter((e) => want.fits.every((f) => e.installer.fits.includes(f)) &&
      (want.for === 'all' || e.installer.for === 'both' || e.installer.for === want.for));
    const where = labelFor(typed, areaKey);

    none.hidden = true;
    body.hidden = false;
    if (intro) intro.hidden = false;
    if (filters) filters.hidden = false;
    title.textContent = `Approved installers near ${area.name}`;

    if (!shown.length) {
      list.innerHTML = '';
      empty.hidden = false;
      mapBox.hidden = true;
      say(`None of the ${all.length} approved installers near ${where} fit everything you chose.`);
      return;
    }
    empty.hidden = true;
    mapBox.hidden = false;
    list.innerHTML = shown.map((e, i) => row(e, i + 1)).join('\n          ');
    placed = drawMap(area, shown);
    const count = shown.length === 1 ? '1 approved installer' : `${shown.length} approved installers`;
    say(`${count} near ${where}, nearest first${shown.length < all.length ? `, ${all.length - shown.length} hidden by your filters` : ''}.`);
  };

  const showNone = (raw) => {
    title.textContent = 'No approved installer found';
    none.querySelector('[data-none-query]').textContent = raw.trim();
    none.hidden = false;
    body.hidden = true;
    if (intro) intro.hidden = true;
    if (filters) filters.hidden = true;
    say(`No approved installer found for ${raw.trim()}.`);
  };

  const search = (raw, scroll) => {
    const key = areaFor(raw);
    if (!key) { showNone(raw); }
    else { areaKey = key; typed = raw; show(); }
    const url = new URL(window.location.href);
    url.searchParams.set('postcode', raw.trim());
    window.history.replaceState(null, '', url);
    if (scroll) {
      const head = document.getElementById('results');
      if (head) head.scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth', block: 'start' });
    }
  };

  finder.addEventListener('submit', (event) => {
    event.preventDefault();
    if (field.value.trim()) search(field.value, true);
  });
  if (filters) {
    filters.addEventListener('change', () => show());
    filters.addEventListener('submit', (event) => event.preventDefault());
  }
  if (empty) {
    const clear = empty.querySelector('[data-clear]');
    if (clear) clear.addEventListener('click', () => { filters.reset(); show(); });
  }

  /*
   * Pointing at or tabbing to an installer lights up its pin, and draws a line from the centre with
   * the distance. Pointing at a pin lights up the installer. Nothing moves when the visitor has
   * asked for less motion.
   */
  const reachLine = () => mapBox.querySelector('.f-map__reach');
  const light = (id, on) => {
    const pin = mapBox.querySelector(`[data-pin="${id}"]`);
    const item = list.querySelector(`[data-installer="${id}"]`);
    if (pin) pin.classList.toggle('is-on', on);
    if (item) item.classList.toggle('is-on', on);
    const line = reachLine();
    const text = mapBox.querySelector('.f-map__reach-label');
    const spot = placed.find((p) => p.e.installer.id === id);
    if (!line || !text) return;
    if (on && spot) {
      line.setAttribute('d', `M${C} ${C}L${spot.x.toFixed(1)} ${spot.y.toFixed(1)}`);
      line.classList.remove('is-drawn');
      void line.getBoundingClientRect();
      line.classList.add('is-drawn');
      /* The distance sits just past the pin, on the far side from the centre, and the pin comes to the front. */
      const dx = spot.x - C, dy = spot.y - C, len = Math.hypot(dx, dy) || 1;
      const ux = dx / len, uy = dy / len;
      text.setAttribute('x', (spot.x + ux * (PIN + 12)).toFixed(1));
      text.setAttribute('y', (spot.y + uy * (PIN + 12) + 5 + uy * 4).toFixed(1));
      text.setAttribute('text-anchor', ux > 0.35 ? 'start' : ux < -0.35 ? 'end' : 'middle');
      if (pin) pin.parentNode.insertBefore(pin, text);
      text.textContent = `${spot.e.miles.toFixed(1)} mi`;
    } else {
      line.classList.remove('is-drawn');
      text.textContent = '';
    }
  };
  let current = null;
  const set = (id) => {
    if (id === current) return;
    if (current) light(current, false);
    current = id;
    if (id) light(id, true);
  };
  list.addEventListener('mouseover', (event) => { const it = event.target.closest('[data-installer]'); if (it) set(it.dataset.installer); });
  list.addEventListener('mouseleave', () => set(null));
  list.addEventListener('focusin', (event) => { const it = event.target.closest('[data-installer]'); if (it) set(it.dataset.installer); });
  list.addEventListener('focusout', (event) => { if (!list.contains(event.relatedTarget)) set(null); });
  mapBox.addEventListener('mouseover', (event) => { const pin = event.target.closest('[data-pin]'); set(pin ? pin.dataset.pin : null); });
  mapBox.addEventListener('mouseleave', () => set(null));
  /* A click on a pin brings its installer into view. */
  mapBox.addEventListener('click', (event) => {
    const pin = event.target.closest('[data-pin]');
    const item = pin && list.querySelector(`[data-installer="${pin.dataset.pin}"]`);
    if (item) item.scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth', block: 'center' });
  });

  /* The page opens on the place in the address (?postcode=), as when the form on a product page sends it here. */
  if (filters) filters.hidden = false;
  const asked = new URLSearchParams(window.location.search).get('postcode');
  if (asked && asked.trim()) {
    field.value = asked.trim();
    const key = areaFor(asked);
    if (key) { areaKey = key; typed = asked; show(); } else { showNone(asked); }
  } else {
    /* The Leeds list in the HTML stays as it is; the map's pins only need their places for the highlight. */
    placed = plot(entriesFor('leeds')).placed;
  }
})();
