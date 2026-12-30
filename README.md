# Tronica Infinity website (Amaatra Group)

The build writes six pages into `dist/`: home, overview, price and plans, payment plan, amenities
and location. They share `assets/` and `amenities/`, so upload the whole `dist` folder to any static
host. The fonts and map load from the internet.

Page names, browser titles and search descriptions are in `src/pages.js`.

The first design is kept in `previous-design/`.

## Fill in before going live (`CONFIG` in `src/data.js`), then `npm run build`

| Key | What it does while empty |
| --- | --- |
| `phone` | A placeholder number shows; clicking it opens the form. |
| `whatsapp` | The WhatsApp button opens the form. |
| `brochureUrl` | The Brochure buttons open the form. |
| `email`, `officeAddress` | "to be added" in the footer. |
| `projectRera`, `agentRera` | "to be published / added" in the footer. |

## Enquiry form
The form is the AutoFunnel form `tronica-enquiry-form`. Its fields are edited in AutoFunnel; the
embed script (the form inside the page and the "Contact Us" pop-up) is at the end of `index.html`.

The build also writes `dist-single/index.html`: the whole site in one file, for AutoFunnel's Upload button.
The menu still opens a separate page for each heading (`#overview`, `#prices` and so on).

## Other content
- Prices, homes, payment plan, distances and FAQs: `src/data.js`
- Banner and amenity images: `public/amenities/` (amenities listed in `src/photos.js`) (AI-generated stand-ins, not the builder's designs)
- Interactive drawings: `src/Drawings.jsx` (built on `src/iso.jsx`)
- Headings and section text: `src/App.jsx`
- Colours: `src/styles/tokens.css` and `src/theme.js` (keep them in step, then `npm run theme`)

## Before publishing
Section 3 of the RERA Act bars advertising or taking bookings for a project before it is
registered. The payment plan suggests registration is still pending.
