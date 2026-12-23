import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { AiConnect } from '@tensorpass/aiconnect';
import { AiConnectProvider } from '@tensorpass/aiconnect-react';
import '@tensorpass/aiconnect-react/styles.css';
import './styles.css';
import { App } from './App';

const siteKey =
  new URLSearchParams(window.location.search).get('siteKey') ??
  import.meta.env.VITE_TENSORPASS_SITE_KEY;

const client = new AiConnect({
  siteKey: siteKey || undefined,
  freeAnswers: true,
  signInCallback: '/callback.html',
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AiConnectProvider client={client}>
      <App />
    </AiConnectProvider>
  </StrictMode>,
);
