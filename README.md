# Personal Portfolio Template

A three-page, responsive portfolio website based on the Figma community design
"Personal Portfolio Template". Plain HTML, CSS and JavaScript: no build step, no
framework and no CDN calls.

## Pages

| File | Contents |
|---|---|
| `index.html` | Home: hero, client logos, case studies, testimonials, recent work, contact form |
| `projects.html` | Case studies with category filter and expandable details, recent work carousel |
| `contact.html` | Contact form and contact details |

## Quick start

Open `index.html` in a browser. To preview it the way a server would serve it:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Folder structure

```
assets/
  css/base.css        colours, fonts, header, footer, buttons
  css/sections.css    page sections and responsive rules
  js/config.js        your settings (edit this)
  js/nav.js           mobile menu
  js/transitions.js   fade-out when changing pages
  js/intro.js         home page gamified intro splash
  js/modal.js         project popup on the Home page
  js/carousel.js      recent work carousel
  js/projects.js      case study filter and deep links
  js/contact.js       form validation and sending
  img/                placeholder images (replace these)
  fonts/              Raleway and IBM Plex Mono, self-hosted
  vendor/swiper/      Swiper 14.5.0
```

## Make it yours

### 1. Text

Edit the three HTML files. The header and footer are repeated in each one, so
apply changes there to all three. Search for these placeholders:

- `Your Name Here` and `Your Name` (headings, titles, meta descriptions, image `alt` text)
- `Lorem ipsum`, `Labore et dolore`, `Intro text:`
- `Work name here`, `Client Name`, `Copyright text`
- `you@example.com`, `+63 000 000 0000`, `Your City, Country` (`contact.html`)
- The LinkedIn, Behance and Twitter links in each header

### 2. Images

Add your files to `assets/img/` and update the matching `src` and `alt` values.

| Placeholder | Used for | Recommended size |
|---|---|---|
| `profile.svg` | Hero photo (shown as a circle) | 700 x 700 |
| `logo-1.svg` to `logo-5.svg` | "Worked with" logos | about 240 x 56, grey, transparent |
| `project-1.svg` to `project-5.svg` | Case studies and recent work | 890 x 600 |
| `client-1.svg` to `client-4.svg` | Testimonial photos | 100 x 100 |
| `favicon.svg` | Browser tab icon | 32 x 32 |

Only use client names, logos and testimonials that you have permission to show.

### 3. Colours and fonts

Change the variables in `:root` at the top of `assets/css/base.css`.

### 4. Add a case study

1. In `projects.html`, copy one `<article class="case">` block.
2. Give it a unique `id` and set `data-category` to its category.
3. For a new category, add a button with a matching `data-filter` value.
4. Add `case--reverse` to put the image on the left.

### 5. Add a carousel slide

Copy an `<li class="swiper-slide work">` block inside `<ul class="swiper-wrapper">`.
Do this in both `index.html` and `projects.html`.

## Animations

### Page transitions

Every page change fades the content out (300 ms, ease-in) and fades the next page
in (450 ms, ease-out). The header stays in place. Change the timings with
`--page-in` and `--page-out` at the top of `assets/css/base.css`.

- It applies to links between your own pages. In-page anchors, links that open in
  a new tab, external links, `mailto:` and `tel:` links, and Ctrl/Cmd-clicks are
  left alone.
- Visitors who ask their device to reduce motion get no animation and no delay.
- Without JavaScript the pages still load normally.

### Home hero effects

On the home page, the name types in and the headshot has a rotating green-and-white
ring. On devices with a mouse or trackpad, hovering over the hero reveals a subtle
green glow and grid, speeds up the ring, and highlights the name. The hover effect
also appears when keyboard focus is inside the hero. Motion respects reduced-motion
preferences; the full name remains available to assistive technology and when
JavaScript is unavailable.

### Home intro splash

The home page opens with a short, game-inspired intro screen. Visitors can start or
skip it, press Escape, or wait for it to close automatically. It does not appear on
the other pages, and its animation is shortened for reduced-motion preferences.

### Project popup (Home page)

Each "Know more" button under Recent Work opens a popup with the project image,
title, summary, extra details and a "View case study" button. It closes with the
X button, the Escape key or a click outside it.

- The image, title and summary come from the slide itself.
- Edit the extra details in the `data-details` attribute of the button.
- The popup's "View case study" button uses the button's `href`, so point it at
  a specific case study such as `projects.html#fintech`.
- The popup markup is the `<dialog id="project-modal">` block near the end of
  `index.html`. To use it on `projects.html`, copy that block, add
  `data-project-modal` to the slide buttons and load `assets/js/modal.js`.
- Without JavaScript the buttons simply open `projects.html`.

## Contact form

Set your options in `assets/js/config.js`.

- **Default (no server):** set `contactEmail`. Submitting opens a pre-filled
  draft in the visitor's email app. Nothing is sent until they send it.
- **Form service or your own API:** set `formEndpoint` to an HTTPS URL. The form
  sends `POST` JSON: `{ "email": "...", "mobile": "...", "message": "..." }`.
  Any 2xx response counts as success.

If the endpoint is on another domain, add it to `connect-src` in the
`Content-Security-Policy` tag of `index.html` and `contact.html`, for example
`connect-src 'self' https://forms.example.com`. The endpoint must also allow
your site's origin (CORS).

Browser validation and the hidden honeypot field only reduce mistakes and simple
spam. **Your endpoint must validate every field again, apply rate limiting and
escape the values before showing or emailing them.**

## Deploy

Upload the whole folder to any static host (GitHub Pages, Netlify, Cloudflare
Pages, S3, or your own web server). Use HTTPS.

Where your host lets you set response headers, add these. They cannot all be set
from inside the HTML:

```
Content-Security-Policy: frame-ancestors 'none'
X-Content-Type-Options: nosniff
Strict-Transport-Security: max-age=31536000
```

## Security notes

Checked on 15 December 2026:

- The only third-party JavaScript is **Swiper 14.5.0** (MIT). `npm audit` reported
  0 vulnerabilities. Its known prototype pollution issue, CVE-2026-27212, was fixed
  in 12.1.2. Registry signature verification (`npm audit signatures`) could not be
  run in the build environment.
- Swiper is stored locally, with only the source map reference removed.
- Each page has a Content Security Policy that blocks inline and remote scripts.
  Keep new scripts and styles in separate files.

An audit result is only true for the day it was run. To check again, or update Swiper:

```bash
mkdir swiper-check && cd swiper-check
npm init -y
npm install --ignore-scripts --save-exact swiper@14.5.0   # or a newer version
npm audit
npm audit signatures
cp node_modules/swiper/swiper-bundle.min.{js,css} ../assets/vendor/swiper/
```

## Browser support

Current versions of Chrome, Edge, Firefox and Safari. Layouts adjust for desktop,
tablet and phone widths. Without JavaScript the pages stay readable and projects
show as a grid; the contact form requires JavaScript.

Automated checks (layout, menu, carousel, form, page transitions and popup) were run in Chromium only, at 320, 390, 768, 1024, 1280 and
1920 px. Test on real devices and in Safari and Firefox before launch.

## Differences from the Figma design

- Photos, project images and client logos are placeholders.
- The navigation collapses into a menu on small screens.
- The design's light grey text on white is kept. It has low contrast; to improve
  it, change `.section--light .muted` to a darker grey such as `#666`.

## Credits and licences

- [Swiper](https://swiperjs.com/): MIT, see `assets/vendor/swiper/LICENSE`
- Raleway and IBM Plex Mono: SIL Open Font License, see `assets/fonts/`
- Social icons: [Font Awesome Free](https://fontawesome.com/license/free), CC BY 4.0; [Bootstrap Icons](https://icons.getbootstrap.com/), MIT; and [Simple Icons](https://github.com/simple-icons/simple-icons), CC0
- Design: "Personal Portfolio Template" from the Figma Community. Check the
  licence on its community page before redistributing this template.
