import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import './tronica.css';
import './styles/site.css';
import Root from './Root.jsx';
import { PAGES } from './pages.js';

const el = document.getElementById('root');
// The dev server serves one HTML file for every address, so there the file name picks the page.
const page = import.meta.env.DEV
  ? PAGES.find((p) => window.location.pathname.endsWith(`/${p.file}`))?.id ?? 'home'
  : el.dataset.page;
const tree = (
  <StrictMode>
    <Root page={page} />
  </StrictMode>
);
// The build step prerenders the page; the dev server starts empty.
if (el.firstElementChild) hydrateRoot(el, tree);
else createRoot(el).render(tree);
