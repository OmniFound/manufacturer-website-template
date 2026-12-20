# Instructions for AI tools: the Holmvent website template

You are helping the owner of a real business turn this demo into their own website. They may know no code, so you do the code and speak to them in plain words.

Holmvent does not exist. Its products, test figures, prices, people, history, installers, warranty and case study are all invented. The HTML, the styles, the scripts and the SEO are real, and they are the part worth keeping.

## 1. Four rules that come before everything else

1. **Never invent a fact.** No review, rating, number of reviews, price, year, name, job, distance, time, opening hour, qualification, membership, guarantee, insurance figure or award may go on the site unless the owner gave it to you. Not as an example, not "for now", not to fill a gap.
2. **No demo fact may stay.** For each claim on a page, ask: did the owner tell me this is true of them? If yes, write theirs. If no, delete the whole sentence, row, card or section, along with its heading, and note what you took out. Never leave a placeholder such as "[your price]" on a page.
3. **Keep the SEO.** Section 7 lists what must survive every edit.
4. **Edit, do not rebuild.** Change the words, facts, photos and links inside the HTML that is there. Keep the class names, `data-` attributes, `id`s and file structure. Do not move the site to a framework or redesign it unless the owner asks.

Reviews matter most. Publishing reviews that no customer wrote is against consumer law in the UK, and against a federal rule in the US. Take the same care with guarantees, insurance and qualifications: customers rely on them.

**What you may write yourself:** headings, wording, the order of things, and general advice you are sure is true for any business in this trade. **What you may not:** anything that says what this business is, has, did, charges or promises. Small words count: "made in Sheffield", "approved", "F-gas certified", "every unit tested", "quietest" and "free to download" are claims, and the demo has them in headings, captions, the figures bands and the footer.

The demo says "we" for the company and "your installer" for the people who sell and fit. If the owner sells in another way, that runs through every page and has to change.

## 2. What is in this repository

```
manufacturer-website-template/
  AGENTS.md       this file
  SEO-NOTES.md    why each part of each page is there
  README.md       for the owner
  index.html                              home page
  wall-mounted.html                       product range page
  aero-wall-mounted-air-conditioner.html  product page
  sectors/offices.html                    sector page
  case-studies/leeds-office.html          case study
  find-an-installer.html                  find an installer page
  guides/what-size-air-conditioner.html   sizing guide
  about.html                              about page
  assets/css/about.css                    about page only
  assets/css/case.css                     case study only
  assets/css/guide.css                    sizing guide only
  assets/css/home.css                     home page only
  assets/css/installer.css                installer page only
  assets/css/product.css                  product page only
  assets/css/range.css                    range page only
  assets/css/sector.css                   sector page only
  assets/css/site.css                     shared styles, with the settings at the top
  assets/js/installer.js                  installer page only: a list of 34 made-up firms
  assets/js/range.js                      range page only: filters and compare
  assets/js/site.js                       menu, capacity choice, drawings, phone bar
  assets/js/sizing.js                     sizing guide only: the calculator and its rules
  assets/fonts/                           the fonts, their stylesheet fonts.css and their licences
  assets/img/                             the photos
```

There is no build step and nothing to install. Each page is one complete HTML file. `.nojekyll`, `.vercelignore` and `.assetsignore` tell hosts what is not part of the website: leave them. Every page loads `assets/css/site.css` first, then one small stylesheet of its own. The colours, fonts and spacing are settings at the top of `site.css`, under "1. Settings".

There are no shared templates. The header, menu, footer, phone bar and business details are written out in full in every page. **When you change one of them, change it in every page**, and put any new style for it in `site.css`, not in the stylesheet of one page.

## 3. How to do the job

**Is there a `facts.md` next to this file? Then the job has started.** Read it first, ask only about what is new or missing, and carry on with the pages that are left. This file describes the demo as it came, so some names and pages will have changed.

1. **Read** this file to the end, then the pages. `SEO-NOTES.md` explains why each part is there.
2. **Ask the owner everything in one message**, using section 4. Do not change a page until they answer. If they give you the address of their website or Google Business Profile and you can open it, collect the facts from it and show them what you found, so they can confirm it.
3. **Write a fact sheet** from their answers: one line for each fact. Save it as `facts.md` next to this file. Others may be able to read it, so leave out anything private, such as a home address. In a chat, show it in your reply. Every claim you put on the site must be on it. Add two short lists at the end: what is not known, and so not on the site, and general advice you wrote, for the owner to check.
4. **Say what you are about to do**, in a few plain lines: the pages you will finish, the sections that will go because there is no true fact for them, and the pages the menu links to that do not exist yet. Then carry on. Wait for an answer only if you would otherwise have to guess.
5. **Change the shared details in every page** with the list in section 5.
6. **Go page by page**, home page first, with section 6 and section 7 open. Read the whole page, not only the matches of a search. Change the words people see and the code in the same pass: title, description, structured data, `alt` text, map labels and `data-` values.
7. **Deal with the links** to pages that are not in the pack (section 8), then the photos, forms and fonts (section 10).
8. **Run the checks** in section 11. Fix what they find and run them again until they are clean.
9. **Report back** as section 12 says.

### If you finish only some of the pages

The owner may want two pages now and the rest later, or have nothing true to put on one. A page that still shows Holmvent must never go online. Some hosts publish everything in the repository, so delete each unfinished page, with the stylesheet and script that only it uses. Nothing is lost: it stays in the original at https://github.com/OmniFound/manufacturer-website-template. Then treat it like any other missing page: no links to it, and not in the sitemap. Tell the owner which pages are left to do.

### Where to work

Work in the owner's own copy, made with "Use this template", never in https://github.com/OmniFound/manufacturer-website-template itself. Make small commits that say plainly what changed. If you open a pull request, tell the owner what to press.

### If you can only read the files

A file's address is https://raw.githubusercontent.com/OmniFound/manufacturer-website-template/main/ and its name. Work on one page at a time, and ask for any file you cannot open.

- Give back every finished file whole, from the first line to the last, under its own file name, ready to save over the old one. Offer it as a download if you can. Never write "the rest stays the same".
- If a page is too long for one reply, say so and send it in numbered parts that join up exactly.
- Keep the fact sheet in view and use the same header, menu, footer and business details on every page.
- Say which checks you could not run because you could not see a file.

## 4. What to ask the owner

Send these as one message. Say that short answers are fine, that they can skip any they like, and that whatever they skip is left off the site, not guessed.

1. What is the company called, and what do you make? What is the registered name, number and address?
2. What phone number and email address should customers use, and trade customers if different? When are the lines answered?
3. What web address will the site use, and where will it be hosted, if you know? Do you have a website now? Send me the link.
4. Which product ranges do you make, and what is in each? Which range and which product should have full pages first?
5. For that product: the data sheet, with every figure, the model codes, and how each figure was tested.
6. Where are your products designed, made and assembled? Which parts are bought in?
7. Who buys from you, and how: direct, through installers, merchants or agents? Please send the list of firms, with town, phone number and what each one does. Have they agreed to be listed?
8. Do you publish prices? If so, which, and do they include VAT and fitting?
9. What is the warranty: how long, what it covers, what it does not, and what the customer must do to keep it?
10. Which standards, certificates and energy labels do the products have? Please give the numbers.
11. When did the company start, who started it, and what are the main dates since? How many people work there?
12. How is a product made and tested, step by step?
13. Which kinds of customer or building do you sell to most? What do they need to know?
14. Which finished project can I write about? The customer, or how to describe them, the problem, what you supplied, the dates, the results and how they were measured. Has the customer agreed?
15. Which files can people download: data sheets, manuals, drawings, BIM objects? Please send them.
16. Who can I name as the author of a technical guide, and who checks it?
17. Which photos and drawings can you send? Is there a logo?
18. What do customers ask you most, and what do you answer?

## 5. Find and replace: the demo firm's details

Search every `.html`, `.css` and `.js` file, **from the top of the list down**: longer names come before the shorter names inside them.

| Find | What it is | Put instead | How often, where |
|---|---|---|---|
| `sales@holmvent.example` | email address | the owner's email | 27, every page |
| `https://holmvent.example` | web address | the owner's web address, with no slash at the end | 210, every page |
| `+441144960723` | phone number in `tel:` links | their number, +44 form, no spaces | 27, every page |
| `+44 114 496 0723` | phone number in the structured data | the same number with spaces | 11, `index.html`, `aero-wall-mounted-air-conditioner.html`, `find-an-installer.html`, `guides/what-size-air-conditioner.html`, `about.html` |
| `0114 496 0723` | phone number as people read it | their number as they write it | 32, every page |
| `Holmvent Works` | the factory, in the address and captions | their premises | 19, every page |
| `Calder Way` | street | their street | 24, every page |
| `S9 4HV` | postcode | theirs | 15, every page |
| `holmvent-logo.png` | logo file in the structured data | their logo file, or delete `logo` | 6, every page but `sectors/offices.html`, `case-studies/leeds-office.html` |
| `Holmvent` | company and brand name | their company name | 269, every page, the styles and scripts |
| `Sheffield` | home city, also in titles | their town | 86, every page, `css/home.css`, `js/installer.js` |
| `HV-` | start of every model code | their codes | 85, `index.html`, `wall-mounted.html`, `aero-wall-mounted-air-conditioner.html`, `find-an-installer.html`, `guides/what-size-air-conditioner.html`, `js/sizing.js` |
| `hv-i-` | installer numbers | theirs, or remove | 111, `find-an-installer.html`, `js/installer.js` |
| `Aero Pro` | product | their product, or remove | 35, `index.html`, `wall-mounted.html` |
| `Aero` | the product on the product page | their product | 353, every page but `find-an-installer.html`, `about.html`, the styles and scripts |
| `aero-wall-mounted-air-conditioner` | the same in file names and links | their product. Rename the page | 60, `index.html`, `wall-mounted.html`, `sectors/offices.html`, `case-studies/leeds-office.html`, `guides/what-size-air-conditioner.html`, `js/sizing.js` |
| `Linea` | product | their product, or remove | 30, `index.html`, `wall-mounted.html` |
| `Margaret Holt` | founder | a real person, or remove | 5, `about.html` |
| `Rachel Okoro` | author of the guide, checked by David Brennan | a real person, or remove | 4, `guides/what-size-air-conditioner.html` |
| `Wharfedge` | installer in the case study, with a quote from Gareth Morley | a real firm and person who have agreed, or remove | 4, `case-studies/leeds-office.html` |
| `1996` | year founded | their year, or remove | 31, every page |

- Sheffield, Leeds, Harrogate and the other towns are real. The firms in them are not.
- Four more products are called Terra, Quad, Duct and Multi. The last two are also inside words such as "ducted" and "multi-split", so change them by hand.
- The logo mark is drawn as an `<svg class="logo__mark">` in the header and footer of every page, and again in `<link rel="icon">`.
- Pages in `sectors/`, `case-studies/` and `guides/` reach the rest of the site with `../` in front of each address. Keep it when you copy a link from one page to another.

This only gets you started. It leaves sentences that are now wrong, such as a true town next to a made-up distance. Section 6 is for those.

## 6. Made-up facts to replace or delete

Every line here needs a true fact from the owner or has to go.

| What | In the demo | Where | If there is no true one |
|---|---|---|---|
| Test figures | capacity, SEER, SCOP, energy class, dB(A), sizes, weights, refrigerant, pipe lengths | `wall-mounted.html`, `aero-wall-mounted-air-conditioner.html`, `sectors/offices.html`, `case-studies/leeds-office.html`, `guides/what-size-air-conditioner.html` | Ask for the data sheet. Never estimate one. Energy and sound figures are regulated, and people specify from them |
| Comparisons | quietest, most efficient, best figures marked in blue | `wall-mounted.html`, `aero-wall-mounted-air-conditioner.html`, `guides/what-size-air-conditioner.html` | Remove, unless the real figures show it |
| Prices | from about £1,800 to buy and fit | `wall-mounted.html`, `aero-wall-mounted-air-conditioner.html` | Remove. The page works without a price |
| Installers | 640 approved installers, eight named near Leeds, 34 in all in `installer.js` | every page | Remove the number everywhere. Leave the installer page out until there is a real list |
| What "approved" means | trained, F-gas certified, registers the warranty | `index.html`, `find-an-installer.html`, `guides/what-size-air-conditioner.html`, `about.html` | Say only what the owner really requires of the firms that sell for them |
| Warranty | 7 years, parts and labour, with what it covers and what keeps it | every page but `sectors/offices.html` | Remove each mention. It is in the titles, questions and structured data too |
| History and size | founded in 1996, six dated events, 220 people, the number of installers at each date | every page | Keep only true dates. Two are enough for a timeline |
| Where it is made | designed in the UK, assembled in Sheffield | every page | Ask. This must be right by law |
| How it is made and tested | six steps, test chambers from -25 to 50 degrees, every unit run before it leaves | `index.html`, `about.html` | Rewrite from what the owner tells you, or remove |
| The case study | an 85-person office in Leeds, eleven units, two weekends, 32% less electricity, a quote | `index.html`, `sectors/offices.html`, `case-studies/leeds-office.html` | Leave the page out, with every mention of it on the home and sector pages |
| Downloads | data sheets, manuals, CAD and BIM files with sizes and dates | every page | Remove. None of the files exist |
| Hours and visits | 8am to 5.30pm on weekdays, technical support on option 2, visits by appointment, a training centre | every page | Remove from the page and from `hoursAvailable` |
| Dates | on the case study, the downloads and the guide | every page | Remove. For the guide, use the real day it goes live |

The sizing rule, the sound levels of everyday things and the notes on refrigerant law are general, but people will act on them, so an engineer at the company must check every figure. For another product, replace the guide or leave it out.

## 7. The SEO that must survive every edit

On every page:

- **One `<h1>`**, which names what the page is about, such as "Wall-mounted air conditioners and heat pumps". Then `<h2>` and `<h3>` in order.
- **Its own `<title>`**, under about 60 characters, starting with the product, the sector or the question, then the company name. **Its own meta description**, about 150 characters, true facts only. No two pages share either.
- **The short answer under the `<h1>`**: one or two sentences saying what it is, who makes it, the range it comes in and how to buy it. Search engines and AI assistants quote these lines. Rewrite them with true facts and keep them short.
- **The web address** in `canonical`, `og:url` and every `url`, `item` and `@id` in the structured data. See section 8.
- **The sharing tags**: `og:title`, `og:description`, `og:image` (a full address starting https://) and `og:image:alt`, changed with the page.
- **The `robots` line** stays `index, follow`. Never add `noindex`.
- **Facts as text in the HTML**: every figure in the specification, sizes, warranty, how to buy. Not in a picture, and not added by a script. The page must read fully with scripts off.
- **Links as real `<a href>` links** whose words say where they go.
- **Every image** keeps `width`, `height` and an `alt` that says what is in this picture. The first large photo keeps `fetchpriority="high"` and its `preload` line in the head. Photos further down keep `loading="lazy"`.
- **The same name, address and phone number**, written the same way, in the header, the page, the footer, the structured data and the owner's Google Business Profile.
- **`<html lang="en-GB">`** must match the language you write in. The demo is in British English.

The home page is the exception on titles: its title starts with the company name, then says what it makes.

Structured data is the `<script type="application/ld+json">` block in the head:

- It must be valid JSON, and it may only say what the page also shows. No true value? Delete the property, not just its value.
- Keep the `@id` pattern (`https://holmvent.example/#organisation` and so on) with the new address. The pages refer to each other through it, so the id of the business must be identical everywhere.
- **Questions**: the `FAQPage` block holds the same questions and answers as the page, word for word. Change both together. Delete a question from one and delete it from the other.
- **Breadcrumbs**: `BreadcrumbList` matches the trail shown at the top of the page.
- **The company** is an `Organization`, with `contactPoint` for each line people can ring. Add `sameAs` with the links to real profiles.
- **The product** is a `ProductGroup` with one `Product` for each size, its code (`sku`, `mpn`) and its figures as `PropertyValue`. Every figure must match the table on the page. For a product in one size, use one plain `Product`.
- **No `offers` or ratings**, on purpose: the company does not sell online and has no reviews on the page. Add a price only if the page shows one that people can pay.
- **The range page** has an `ItemList` of the models on it, in the same order, with the true number. **The installer page** has one of `HVACBusiness` entries: list only real firms that have agreed, under a type that fits.
- **The case study and the guide** are an `Article`. `author` and `reviewedBy` must be real people who wrote and checked it.

Comments that start `SEO:`, `Local:`, `Speed:` or `Images:` say why a part is there. Anyone can see them in the page source, so rewrite or delete any that mention the demo's facts.

## 8. Pages, web addresses and links

| File | What it is | Address in the code |
|---|---|---|
| `index.html` | Home page: what the company makes, its ranges, sectors, works, case study, sizes, questions | `/` |
| `wall-mounted.html` | Page for one product range, wall-mounted units: nine models, filters, a comparison | `/products/wall-mounted` |
| `aero-wall-mounted-air-conditioner.html` | Page for one product, the Aero: key figures, drawings, full specification, downloads | `/products/wall-mounted/aero` |
| `sectors/offices.html` | Page for one kind of customer, offices: sizes by room, systems, noise, running costs | `/sectors/offices` |
| `case-studies/leeds-office.html` | Case study: a Leeds office, from the brief to the results | `/case-studies/leeds-office` |
| `find-an-installer.html` | Find an installer: a search, a list and a map | `/find-an-installer` |
| `guides/what-size-air-conditioner.html` | Guide: what size air conditioner, with a calculator | `/guides/what-size-air-conditioner` |
| `about.html` | About page: history, how it is made and tested, warranty, the works | `/about` |

**The address in the code must be the address the page opens at.** The demo leaves `.html` off, and some addresses do not match the file: `wall-mounted.html` is `/products/wall-mounted` in the code. Pick one way and use it for `canonical`, `og:url`, the structured data and the sitemap:

- Cloudflare drops `.html` by itself: use `https://www.example.com/about`.
- Not sure where the site will live, or it is ordinary web hosting: use the file name, `https://www.example.com/about.html`.
- The home page is always `https://www.example.com/`.

Links between pages use file names, so the site also works from a folder. Keep them that way. If you rename a page, such as `wall-mounted.html` to `garden-gates.html`, change every link to it.

Add two small files next to `index.html` at the end: `sitemap.xml`, listing the full address of each page that exists, and `robots.txt`, with `User-agent: *`, `Allow: /` and a `Sitemap:` line.

### Links to pages that are not in the pack

The menu, footer and text link to these 49 pages and files, which do not exist yet. When the site goes online, **no link may lead to a missing page.** For each one, either build the page from true facts, or remove the link. Where the link is the name of a service or a town, keep the words as plain text: `<span>` in place of `<a>`. For a product or sector that has no page yet, remove its card or row.

| Missing | Linked from | What to do |
|---|---|---|
| `products.html`, `floor-standing-consoles.html`, `ceiling-cassettes.html`, `ducted-units.html`, `multi-split-systems.html`, `outdoor-units.html`, `controls-and-accessories.html` | every page | Range pages. Build one for each range, from a copy of `wall-mounted.html`. `products.html` can point to the ranges on the home page |
| `linea-wall-mounted-air-conditioner.html`, `aero-pro-wall-mounted-air-conditioner.html`, `quad-ceiling-cassette.html`, `duct-ducted-unit.html`, `multi-split-outdoor-unit.html`, `aero-outdoor-unit.html`, `wired-wall-controller.html`, `condensate-pump.html`, `building-management-gateway.html`, `holmvent-app.html` | `index.html`, `wall-mounted.html`, `aero-wall-mounted-air-conditioner.html`, `sectors/offices.html`, `case-studies/leeds-office.html` | Product pages. Build one for each real product, from a copy of the Aero page |
| `sectors.html`, `sectors/homes.html`, `sectors/server-rooms.html`, `sectors/retail.html`, `sectors/hotels.html` | every page | Sector pages. Build one where there is something true to say, from a copy of `sectors/offices.html` |
| `case-studies.html`, `guides.html` | every page | With one of each, link straight to it, and change the breadcrumb |
| `request-a-quote.html`, `contact.html` | every page | Build one contact page with the phone, email, address and a form, and point both here |
| `downloads.html` and 13 files in `downloads/`, such as `aero-data-sheet.pdf` | every page | Put the real files in `downloads/`. Remove every row that has no file |
| `trade.html`, `approved-installers.html`, `technical-support.html`, `warranty.html` | every page | Build from true details, or point to the contact page |
| `search.html` | every page | Remove, unless the host offers a search |
| `privacy.html`, `terms.html`, `cookies.html`, `accessibility.html` | every page | A privacy notice is needed with a form. Remove the others, unless the owner has them |

To build a page, copy the closest one, then write it fresh. A sector page needs to say something that is only true of that kind of customer.

## 9. Parts that are tied together

If you remove or change one, change the other.

- **The capacity choice** on the product page. Choosing a size changes the key figures, the drawings and the marked column, all read from the table `#aero-spec` by `data-spec-row` and `value`. The table, the figures shown first (the 3.5 kW size) and the structured data must agree. For a product in one size, keep only the table.
- **The range page.** Filters and compare read the `data-` values on each card (`data-kw`, `data-seer` and so on), which must match its text. Other products need other filters: change the form, the cards and `range.js` together, or remove the filters and keep the list.
- **The installer page.** The list for Leeds is in the HTML and in the structured data. All 34 firms, with distances and the towns people can search for, are in `installer.js`, between `data:start` and `data:end`. The first picture is a grid of 640 squares. If the page goes, change every "Find an installer" button, and the postcode forms on seven other pages, to the contact page.
- **The calculator** on the guide has its rules, units and answers in `sizing.js`, and the same results in a table for visitors without scripts. Change both or neither.
- **The drawings** (`<svg class="drawing">`) show the demo product, a Leeds building, a site plan and a map, with numbers typed in. Remove each one, or have it redrawn from real dimensions.
- **The list of ranges** appears on the home page, in the footer of every page and on the range page. Keep them the same.
- **The footer.** A UK limited company must show its registered name, number and registered office on its website. Tell the owner to check.
- A link to a section, such as `href="#downloads"`, stops working when that section goes. Search for links to every `id` you remove.

## 10. Photos, forms and fonts

**Photos.** The pictures were made for this demo. They do not show the owner's work, people or premises, so a caption or `alt` text that says they do is false. Swap them for the owner's own photos where you can. If there are none yet, a demo picture may stay for now as decoration, with no caption, an `alt` that only says what is in it, and only if it fits the business. A manufacturer cannot keep them: they show products it does not make. Ask for product photos on a plain background before you start. Give a photo a new file name only when no page uses the old one.

Each photo is in `assets/img/` in two sizes and two formats, such as `works-test-768.avif` and `.webp`. To swap one:
1. Save the new photo in `assets/img/`, cropped to the same shape, about 1536 pixels wide and under 300 KB, with a plain file name that says what it shows.
2. In its `<picture>`, point the `<img src>` at it, correct `width` and `height`, and write a new `alt`. If you have only one file, delete the `<source>` lines above the `<img>`.
3. If it is the first photo on a page, change the `preload` line in the head too (or delete it), and `og:image` with its size and `alt`.

Some photos are on several pages, so search for the file name before you change one.

**Forms.** There is no message form in the pack. The postcode forms lead to the installer page, where a script answers from its made-up list. "Request a quote" leads to a page that is not in the pack. Until a form is connected, nothing a customer types will reach the owner. A web page cannot send an email by itself, so "just send it to my email" needs one of these:
- **A form service**, such as Formspree: the owner opens an account and gets a web address. Put it in the form's `action` and keep `method="post"`.
- **Netlify**, if the site is hosted there: add `netlify` and a `name` to the `<form>`, remove `action="#"`, and turn on form detection in the site's settings.
- **The host's own form script**, if it has one.
- **No form for now**: the right choice until the owner has picked one of the others. Take out the `<form>`, keep the section and its `id`, so the buttons that lead to it still work, and fill the space with the phone number, an email link and what to put in the message. Offer to add the form later.

The choice above is for the contact page you build. The filters on the range page and the calculator on the guide are not messages to the owner. Keep every `<label>`, `name` and `autocomplete`, and send a test message before the site goes live. A form collects personal details, so the site needs a true privacy notice. You can draft one, and the owner must check it.

**Fonts.** Geist (all text, 400 to 700) and Geist Mono (figures and codes, 400 to 600) are files in `assets/fonts/`, so the pages ask no other server for anything. For other fonts, add their WOFF2 files there and to `fonts.css`, then change the names in `site.css` and the font `preload` lines in every page. Keep the `OFL` licence of each font you keep. When a page is opened from a folder, Chrome logs that a font preload was blocked: that is harmless.

## 11. Checks before you say it is finished

Run these on every page. If you can run code, write a script for checks 2 to 6 and do not commit it.

1. **Nothing left of the demo.** Both searches should find nothing, in text, code or comments. Look at the file names too:

```
grep -rnE --include='*.html' --include='*.css' --include='*.js' '[Hh]olmvent|Sheffield|sheffield|Calder Way|S9 4HV|Margaret Holt|Okoro|Rachel|Brennan|Wharfedge|Morley|River Don|Holbeck|Hollins and Webb|Marlowe|Oldroyd|Brightmore|Garside|Pennock|Stannard|HV-|hv-i|[Aa]ero\b|[Ll]inea|[Tt]erra\b|[Qq]uad\b|Duct (50|70|100|125)|Multi [23]|Leeds|leeds|Harrogate|0114|1144960|114 496|1632|\.example' .
grep -rnE --include='*.html' --include='*.js' '1996|\b640\b|\b220\b|7.year|S(EER|COP)|dB\(A\)|£1,800|third less|(January|February|March|April|May|June|July|August|September|October|November|December) 202[0-9]' .
```

   No search tool? Read each page and look for those names and figures. A match that is true of the real business is fine, but look at each one. If the owner makes something else, search for the demo's own words too: `air condition|heat pump|cooling|refrigerant|F-gas|capacity|install|kW|wall-mounted`.
2. **Every link works.** Each `href`, `src`, `srcset` and `action` points at a file that exists, and each `#` link at an `id` on that page. Delete photos, styles and scripts that no page uses.
3. **The structured data parses** as JSON, uses only the new web address, and matches the page. Each question and answer is the same in both places.
4. **One `<h1>` per page.** Titles and descriptions are all different and the right length.
5. **Each `canonical` and `og:url`** is the address the page will open at.
6. **Every image** has `width`, `height` and an `alt` that is true of that picture.
7. **Every fact is on the fact sheet.** Read each page from top to bottom, including the head, as a stranger would. Stop at each name, number, date, price, place and promise and find it on the sheet. If it is not there, delete it.
8. **Look at it** in a browser if you can, on a wide screen and on a phone 360 pixels wide. No gap where a section was, no empty heading, no broken photo. The business name and the menu button fit on one line on the phone. Rows of cards still fill the width: the ranges, sectors and installer cards have set numbers of columns in each page's stylesheet.

## 12. What to tell the owner at the end

In plain words, and short:
- the pages that are ready, and what you changed
- what you took out because there was no true fact for it, so they can send one later
- what they must still do: photos, the form, the privacy notice, pages not built yet
- anything you were unsure of, and any general advice they should check
- how to put it online: "Put it online" in `README.md`
