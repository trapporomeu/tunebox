import { QueryClientProvider } from '@tanstack/react-query';
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from '@/App';
import { IconDefaults } from '@/kit/icons';
import '@/index.css';
import { queryClient } from '@/api/query-client';
import { PlatformProvider } from '@/platform/context';
import { webPlatform } from './platform';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <PlatformProvider platform={webPlatform}>
        <IconDefaults>
          <App />
        </IconDefaults>
      </PlatformProvider>
    </QueryClientProvider>
  </React.StrictMode>,
);
