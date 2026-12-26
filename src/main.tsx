import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import './styles/index.css';

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);
// The production build is pre-rendered; the dev server is not.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);

// Deep links like /#services: the target exists only after the first render.
if (location.hash && !location.hash.startsWith('#service-')) {
  requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' }));
}
