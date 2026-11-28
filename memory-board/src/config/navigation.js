export const MAIN_NAV = [
  { id: 'home', label: 'Головна', to: '/' },
  {
    id: 'board',
    label: 'Дошка',
    children: [
      { id: 'timeline', label: 'Хронологія', to: '/board' },
      { id: 'posts', label: 'Усі пости', to: '/posts' },
      { id: 'new-post', label: 'Новий пост', to: '/posts/new' },
    ],
  },
  { id: 'gallery', label: 'Галерея', to: '/gallery' },
  { id: 'about', label: 'Про проєкт', to: '/about' },
  { id: 'contacts', label: 'Контакти', to: '/contacts' },
]
