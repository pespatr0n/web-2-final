import { createBrowserRouter } from 'react-router'
import AppShell from '@/components/layout/AppShell.jsx'
import RouteError from './RouteError.jsx'

const page = (load) => async () => ({ Component: (await load()).default })
const placeholder = page(() => import('@/pages/PlaceholderPage.jsx'))

export const router = createBrowserRouter([
  {
    path: '/',
    Component: AppShell,
    errorElement: <RouteError />,
    children: [
      {
        errorElement: <RouteError />,
        children: [
          { index: true, lazy: page(() => import('@/pages/HomePage.jsx')), handle: { hero: 'large' } },
          { path: 'board', lazy: placeholder, handle: { title: 'Хронологія' } },
          {
            path: 'posts',
            handle: { title: 'Усі пости' },
            children: [
              { index: true, lazy: placeholder },
              { path: 'new', lazy: placeholder, handle: { title: 'Новий пост' } },
            ],
          },
          { path: 'gallery', lazy: placeholder, handle: { title: 'Галерея' } },
          { path: 'about', lazy: placeholder, handle: { title: 'Про проєкт' } },
          { path: 'contacts', lazy: placeholder, handle: { title: 'Контакти' } },
          {
            path: '*',
            loader: () => {
              throw new Response('Not Found', { status: 404, statusText: 'Not Found' })
            },
          },
        ],
      },
    ],
  },
])
