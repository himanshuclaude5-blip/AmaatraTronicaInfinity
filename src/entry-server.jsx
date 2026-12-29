import { renderToString } from 'react-dom/server';
import Root from './Root.jsx';

export { PAGES } from './pages.js';
export const render = (page) => renderToString(<Root page={page} />);
