# A Farewell to Remember — GDG On Campus IGDTUW

A digital farewell invitation for the seniors: a sealed envelope that opens into a handmade scrapbook.

## Run locally

```
npm install
npm run dev
```

## Edit content

Everything editable is in **`src/config.js`**:

- `EVENT`: names, date, time, venue, the Maps link and the calendar start time (1 PM IST = `20261217T073000Z`; no end time is set).
- `LOGO.logoSrc`: put the logo in `/public` (e.g. `public/gdg-logo.png`) and set `'/gdg-logo.png'`. Leave it empty to use the small hand-inked mark.
- `PHOTOS`: put 2–3 images in `public/photos/` and list them, e.g. `{ src: '/photos/team.jpg', caption: 'day one ♡' }`. If the list is empty, the Polaroid section is hidden. An image that fails to load is dropped.
- `LETTER` and `CLOSING`: the text of the little letter and of the closing note.

## Deploy

- **Vercel**: import the folder or repo. It detects Vite (build `npm run build`, output `dist`).
- **Netlify**: `netlify.toml` is included. You can also drag the `dist/` folder into Netlify Drop.
