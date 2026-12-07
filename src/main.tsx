import { hydrateRoot, createRoot } from 'react-dom/client';
import App from './App.tsx';
import { normalizePathname } from './content/site.ts';
import './index.css';

const container = document.getElementById('root')!;
const prerenderedRoute = container.getAttribute('data-route');
const currentRoute = normalizePathname(window.location.pathname);

// Hydrate only when the static pre-rendered DOM matches the active route
if (container.hasChildNodes() && prerenderedRoute === currentRoute) {
  hydrateRoot(container, <App />);
} else {
  createRoot(container).render(<App />);
}
