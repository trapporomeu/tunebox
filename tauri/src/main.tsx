import { QueryClientProvider } from '@tanstack/react-query';
import React from 'react';
import ReactDOM from 'react-dom/client';
// import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import App from '@/App';
import { IconDefaults } from '@/kit/icons';
// Import CSS from app directory using alias so Tailwind can scan the source files
import '@/index.css';
import { queryClient } from '@/api/query-client';
import { PlatformProvider } from '@/platform/context';
import { tauriPlatform } from './platform';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <PlatformProvider platform={tauriPlatform}>
        <IconDefaults>
          <App />
        </IconDefaults>
        {/* <ReactQueryDevtools initialIsOpen={false} /> */}
      </PlatformProvider>
    </QueryClientProvider>
  </React.StrictMode>,
);
