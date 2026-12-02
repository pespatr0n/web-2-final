import { createBrowserRouter } from 'react-router'
import RequireAuth from '@/auth/RequireAuth.jsx'
import AppShell from '@/components/layout/AppShell.jsx'
import RouteError from './RouteError.jsx'

const page = (load) => async () => ({ Component: (await load()).default })
const placeholder = page(() => import('@/pages/PlaceholderPage.jsx'))
const postForm = page(() => import('@/pages/PostFormPage.jsx'))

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
          {
            Component: RequireAuth,
            children: [
              { path: 'board', lazy: page(() => import('@/pages/BoardPage.jsx')), handle: { title: 'Хронологія' } },
              {
                path: 'posts',
                handle: { title: 'Усі пости' },
                children: [
                  { index: true, lazy: page(() => import('@/pages/PostsPage.jsx')) },
                  { path: 'new', lazy: postForm, handle: { title: 'Новий пост' } },
                  { path: ':id', lazy: page(() => import('@/pages/PostPage.jsx')), handle: { title: 'Перегляд' } },
                  { path: ':id/edit', lazy: postForm, handle: { title: 'Редагування' } },
                ],
              },
              { path: 'gallery', lazy: page(() => import('@/pages/GalleryPage.jsx')), handle: { title: 'Галерея' } },
            ],
          },
          { path: 'login', lazy: page(() => import('@/pages/LoginPage.jsx')), handle: { title: 'Вхід' } },
          {
            path: 'register',
            lazy: page(() => import('@/pages/RegisterPage.jsx')),
            handle: { title: 'Реєстрація' },
          },
          {
            path: 'reset-password',
            lazy: page(() => import('@/pages/ResetPasswordPage.jsx')),
            handle: { title: 'Відновлення пароля' },
          },
          { path: 'about', lazy: placeholder, handle: { title: 'Про проєкт' } },
          {
            path: 'contacts',
            lazy: page(() => import('@/pages/ContactsPage.jsx')),
            handle: { title: 'Контакти' },
          },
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
