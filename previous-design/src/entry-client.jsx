import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import './tronica.css';
import './styles/site.css';
import Root from './Root.jsx';

const el = document.getElementById('root');
const tree = (
  <StrictMode>
    <Root />
  </StrictMode>
);
// The build step prerenders the page; the dev server starts empty.
if (el.firstElementChild) hydrateRoot(el, tree);
else createRoot(el).render(tree);
