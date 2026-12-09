import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import { ErrorBoundary } from './components/ErrorBoundary.tsx';
import './index.css';

const rootElement = document.getElementById('root')!;
createRoot(rootElement).render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);

// Signal to initial boot watchdog that app has successfully mounted
(window as unknown as { __KRONIK_LOADED__?: boolean }).__KRONIK_LOADED__ = true;
