import { createBrowserRouter } from 'react-router'
import RouteError from './RouteError.jsx'

// Pages are lazy-loaded so each route ships only its own code.
export const router = createBrowserRouter([
  {
    path: '/',
    errorElement: <RouteError />,
    children: [
      {
        index: true,
        lazy: async () => ({ Component: (await import('@/pages/HomePage.jsx')).default }),
      },
    ],
  },
])
