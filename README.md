# Manufacturer website template

A free website template for a manufacturer that sells through installers, dealers or agents. Eight finished pages in plain HTML, CSS and JavaScript, with the SEO built in, and instructions an AI tool can follow to turn them into your own website.

![The home page of the demo manufacturer website: a technical drawing of a wall unit beside the heading Air conditioners and heat pumps, made in Sheffield](.github/screenshot.webp)

You can open every page, with a note beside each part on why it is there, at https://www.omnifound.com/seo-website-templates

> [!IMPORTANT]
> **The business is made up.** Holmvent does not exist. Its products, test figures, prices, people, history, installers, warranty and case study are all invented. Before your site goes online, replace each one with a true fact about your business, or delete it. Publishing reviews that your customers did not write is against consumer law in the UK, and against a federal rule in the US.

## What is in it

- **Home page** (`index.html`): what you make, who it is for and how to buy it.
- **Product range page** (`wall-mounted.html`): one product range, with filters and a comparison. Copy it for each range.
- **Product page** (`aero-wall-mounted-air-conditioner.html`): one product, with its full specification and downloads. Copy it for each product.
- **Sector page** (`sectors/offices.html`): one kind of customer and what suits them. Copy it for each sector.
- **Case study** (`case-studies/leeds-office.html`): one finished project, from the brief to the results.
- **Find an installer page** (`find-an-installer.html`): where to buy, with a search, a list and a map.
- **Sizing guide** (`guides/what-size-air-conditioner.html`): how to choose the right size, with a calculator.
- **About page** (`about.html`): your history, how you make and test things, and your works.

| File | What it is |
|---|---|
| `AGENTS.md` | The instructions for an AI tool. They also help if you make the changes by hand. |
| `SEO-NOTES.md` | Why each part of each page is there, page by page. |
| `assets/` | The styles, scripts, photos and fonts. |
| `LICENCE.txt` | What you may do with the template. |

There is no build step and nothing to install. The fonts are included, and the pages ask no other server for anything. To look at the site on your computer, press **Code**, then **Download ZIP**, unzip it and double-click `index.html`.

The menu and footer also lead to 49 pages and files that are not here yet. `AGENTS.md` lists them, so each one gets built or its link taken out.

## Make it yours with an AI tool

You need no coding knowledge. It helps to have these ready: your company details, the data sheet for one product, a list of your ranges, how customers buy from you, your warranty terms, one finished project, and photos of your products.

1. Press **Use this template** at the top of this page, then **Create a new repository**. That makes your own copy. You need a GitHub account, which is free, and the copy can be private.
2. Open your copy in an AI tool that works with GitHub, such as Claude Code, Codex, Cursor or GitHub Copilot.
3. Paste this message. It asks for your details first, then changes the pages.

```text
I want to turn this website template into the website for my own business: https://github.com/OmniFound/manufacturer-website-template. I am not a developer, so please do the code yourself and explain things to me in plain words.

1. First, read AGENTS.md from start to finish and follow it for the whole job. It is at the top of the repository, and at https://raw.githubusercontent.com/OmniFound/manufacturer-website-template/main/AGENTS.md. If you cannot open it, stop and tell me, so that I can attach it.

2. Then ask me for my business's real details, all in one message, using the list of questions in AGENTS.md. Do not change any page until I have answered. If I give you a link to my website or my Google Business Profile and you can open it, show me the facts you found so that I can confirm them.

3. The business in the template, Holmvent, does not exist. Every review, rating, price, person, job, guarantee, insurance figure, date and place in it is made up. Replace each one with a true fact that I gave you, or delete it. Never make one up, not even as an example. If you are not sure whether something is true of my business, ask me or leave it out.

4. Write my answers down as a fact sheet and show it to me. Nothing about my business goes on the website unless it is on that sheet. Then carry on without waiting, unless you would have to guess at something.

5. Make the changes, and keep the SEO as AGENTS.md describes: the headings, page titles, descriptions, web addresses, structured data, links and image descriptions.
   - If you can change files in my own copy of the repository, work there. Leave the original at github.com/OmniFound alone.
   - If you can only read the files, work on one page at a time. Give me each finished file whole, with the name to save it under. Never shorten it.

6. When the pages are done, run the checks in AGENTS.md and fix what they find. Then tell me what you changed, what you took out because I had no true fact for it, what you still need from me, and how to put the website online.

Start now: read AGENTS.md, then ask me your questions.
```

4. Read every page yourself before it goes online, and check that each fact on it is yours. You know your business and the tool does not.

**Using an AI chat instead?** Paste the same message. If the chat cannot open the link, download the ZIP from the **Code** button and attach it.

**By hand?** Sections 5 and 6 of `AGENTS.md` list every detail to change.

## Put it online

Finish the pages first. Once your repository is connected to a host, each change you save goes live.

The website is at the top of the repository, which is where hosts look for it, so there is nothing to set up:

- **Netlify:** open https://app.netlify.com/start, choose GitHub and then your repository. Leave the build command and the publish directory empty, and deploy.
- **Cloudflare Pages:** in the dashboard, open Workers & Pages, create an application, continue to Pages and import your repository. Leave the build command and the build output directory empty, and deploy.
- **Vercel:** open https://vercel.com/new and import your repository. Leave the framework preset on "Other", and deploy. Vercel's free plan is for personal use only, so a business needs a paid one.
- **Webflow Cloud** also takes plain HTML from a repository. Its guide is at https://developers.webflow.com/webflow-cloud/static-apps
- **GitHub Pages** is good for showing somebody a draft: in your repository, open Settings, then Pages, and publish `main` from `/ (root)`. GitHub does not allow it as free hosting for an online business or a shop, and on a free account the repository has to be public.
- **Ordinary web hosting:** download the ZIP of your repository and upload the `.html` files, the `assets` folder, `robots.txt` and `sitemap.xml`, usually to a folder called `public_html`.

Then:

1. Connect your domain. Each host has a guide for this.
2. Check that the web address in the code of each page is your own. Look for `canonical` near the top.
3. Click every link. Send yourself a test message from any form you have added.
4. Add the site to Google Search Console, which is free, and give it the address of your sitemap.
5. Ask the firms that sell your products to link to the page of the product they sell.

Some hosts publish every file in a repository, so `README.md`, `AGENTS.md` and `facts.md` may be readable at your web address. Keep private details out of them, or delete them once the site is finished.

## Good to know

- **Photos.** The pictures were made for this demo and show products that do not exist. A manufacturer has to show what it really makes, so plan to replace them.
- **Forms.** The postcode search looks in a made-up list of installers, and there is no quote form in the pack. An AI tool can build a contact page with a form and point the buttons to it.
- **Privacy.** A form collects people's details, so your site needs a privacy notice that is true for your business. There is not one here.
- **Language.** The demo is written in British English.

## The licence, in plain words

You may use this template and change it, free, for your own website or a client's website. Please do not resell it, or publish it again as a template. The full text is in [LICENCE.txt](LICENCE.txt).

The fonts come with their own licence, the SIL Open Font License, which is in `assets/fonts/`.

Made by OmniFound, an SEO agency in the UK.
