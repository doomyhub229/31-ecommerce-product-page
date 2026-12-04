# E-commerce product page

A responsive sneaker product page built with React and Vite for the Frontend Mentor challenge.

## Features

- Responsive mobile, tablet and desktop layouts
- Product image gallery, thumbnails and desktop lightbox
- Quantity selector and shopping cart with aggregated quantities and removal
- Keyboard controls, native dialogs, focus restoration and screen-reader announcements
- Reduced-motion support and reusable design tokens

Navigation categories are static because this demo does not include separate category pages or checkout. Cart state is held in memory.

## Getting started

Use a Node.js version supported by the installed Vite version.

```bash
npm ci
npm run dev
```

## Quality checks

```bash
npm run lint
npm run build
npm run preview
```

The production output is in `dist/`.

## Structure

- `src/components/` — UI components
- `src/hooks/` — cart state and native dialog synchronization
- `src/data/` — product information and images
- `src/utils/` — shared currency formatter
- `src/index.css` — design tokens, reset and global accessibility styles
- `src/App.css` — component styles and responsive layouts

## Credits

Challenge and supplied design assets: [Frontend Mentor](https://www.frontendmentor.io/).
