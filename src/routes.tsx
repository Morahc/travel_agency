import { createBrowserRouter } from 'react-router';
import { Layout } from './components/Layout';
import { Loading } from './components/Loading';
import { NotFound, RouteError } from './components/RouteError';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    HydrateFallback: Loading,
    // Last resort if the layout itself fails to render.
    ErrorBoundary: RouteError,
    children: [
      {
        // Page-level errors (e.g. a failed chunk load after a redeploy) render inside the layout.
        ErrorBoundary: RouteError,
        children: [
          {
            index: true,
            lazy: async () => ({ Component: (await import('./pages/Home')).Home }),
          },
          {
            path: 'destinations',
            lazy: async () => ({ Component: (await import('./pages/Destinations')).Destinations }),
          },
          {
            path: 'destinations/:slug',
            lazy: async () => {
              const { Destination, loader } = await import('./pages/Destination');
              return { Component: Destination, loader };
            },
          },
          {
            path: 'services',
            lazy: async () => ({ Component: (await import('./pages/Services')).Services }),
          },
          {
            path: 'about-us',
            lazy: async () => ({ Component: (await import('./pages/About')).About }),
          },
          {
            path: 'faqs',
            lazy: async () => ({ Component: (await import('./pages/Faqs')).Faqs }),
          },
          {
            path: 'enquire',
            lazy: async () => ({ Component: (await import('./pages/Enquire')).Enquire }),
          },
          { path: '*', Component: NotFound },
        ],
      },
    ],
  },
]);
