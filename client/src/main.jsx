import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider, hashKey } from '@tanstack/react-query';
import { getLang } from './lib/lang';
import { HelmetProvider } from 'react-helmet-async';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import { ConsultProvider } from './context/ConsultContext';
import { CurrencyProvider } from './context/CurrencyContext';
import { I18nProvider } from './context/I18nContext';
import { captureUtm } from './lib/utm';
import App from './App';
import './index.css';

captureUtm();

const queryClient = new QueryClient({
  defaultOptions: {
    // Cached data is kept per language, so switching language shows that language's content (not stale English).
    queries: { queryKeyHashFn: (key) => hashKey([...key, getLang()]), refetchOnWindowFocus: false, retry: (count, err) => err?.status >= 500 && count < 2 },
  },
});

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <ToastProvider>
            <AuthProvider>
              <CurrencyProvider>
                <I18nProvider>
                  <ConsultProvider>
                    <App />
                  </ConsultProvider>
                </I18nProvider>
              </CurrencyProvider>
            </AuthProvider>
          </ToastProvider>
        </BrowserRouter>
      </QueryClientProvider>
    </HelmetProvider>
  </StrictMode>,
);
