const routes = [
  {
    path: '/',
    component: () => import('src/layouts/LoginPage.vue')
  },
  {
    path: '/register',
    component: () => import('src/layouts/RegisterPage.vue')
  },
  {
    path: '/dashboard',
    component: () => import('src/layouts/MainPage.vue')
  },

  // Always leave this as last one,
  // but you can also remove it
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue')
  }
]

export default routes
