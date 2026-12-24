import {StrictMode} from 'react';
import {createRoot, hydrateRoot} from 'react-dom/client';
import App from './App.tsx';
import WhatsAppButton from './WhatsAppButton.tsx';
import './index.css';

const rootElement = document.getElementById('root')!;

if (rootElement.innerHTML !== '<!--ssr-outlet-->') {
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
