import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import WhatsAppButton from './WhatsAppButton';
import { getRouteMeta, getAllRoutes } from './seoData';

export function render(urlPath: string = '/') {
  return renderToString(
    <StrictMode>
      <App initialPath={urlPath} />
      <WhatsAppButton />
    </StrictMode>
  );
}

export { getRouteMeta, getAllRoutes };
