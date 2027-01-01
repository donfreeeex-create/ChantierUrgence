import {StrictMode} from 'react';
import {createRoot, hydrateRoot} from 'react-dom/client';
import App from './App.tsx';
import WhatsAppButton from './WhatsAppButton.tsx';
import './index.css';

const rootElement = document.getElementById('root')!;

const hasPrerenderedDom =
  rootElement.children.length > 0 && !rootElement.innerHTML.includes('<!--ssr-outlet-->');

if (hasPrerenderedDom) {
  hydrateRoot(
    rootElement,
    <StrictMode>
      <App />
      <WhatsAppButton />
    </StrictMode>
  );
} else {
  createRoot(rootElement).render(
    <StrictMode>
      <App />
      <WhatsAppButton />
    </StrictMode>
  );
}
