import Helper from 'src/helper/index'
const routes = [
  {
    path: '/',
    component: () => import('src/layouts/LoginPage.vue'),
    beforeEnter: function (to, from, next) {
      const token = Helper.checkAuth()
      if (token) next('/dashboard')
      else next()
    }
  },
  {
    path: '/register',
    component: () => import('src/layouts/RegisterPage.vue')
  },
  {
    path: '/attendance',
    component: () => import('pages/school/attendance-display/index.vue')
  },
  {
    path: '/',
    component: () => import('src/layouts/MainPage.vue'),
    children: [
      { path: 'dashboard', name: 'dashboard', component: () => import('pages/index.vue') },
      { path: 'appointment', name: 'appointment', component: () => import('pages/appointment/index.vue') },
      { path: 'user', name: 'user', component: () => import('pages/user/index.vue') },
      { path: 'patient', name: 'patient', component: () => import('pages/patient/index.vue') },
      { path: 'service', name: 'service', component: () => import('pages/service/index.vue') },
      { path: 'insurance', name: 'insurance', component: () => import('pages/insurance/index.vue') },
      { path: 'fee', name: 'fee', component: () => import('pages/fee/index.vue') },
      { path: 'payment-type', name: 'payment-type', component: () => import('pages/payment-type/index.vue') },
      { path: 'license-key', name: 'license-key', component: () => import('pages/license-key/index.vue') },
      // school
      { path: 'student', name: 'student', component: () => import('pages/school/student/index.vue') },
      { path: 'teacher', name: 'teacher', component: () => import('pages/school/teacher/index.vue') },
      { path: 'manage-attendance', name: 'manage-attendance', component: () => import('pages/school/attendance/index.vue') },
      { path: 'section', name: 'section', component: () => import('pages/school/section/index.vue') },
      { path: 'grade', name: 'grade', component: () => import('pages/school/grade/index.vue') },
      { path: 'school-year', name: 'school-year', component: () => import('pages/school/school-year/index.vue') },
      { path: 'sms-monitoring', name: 'sms-monitoring', component: () => import('pages/school/sms-monitoring/index.vue') },
      { path: 'integration', name: 'integration', component: () => import('pages/school/integration/index.vue') },
      
      { path: 'supplier', name: 'supplier', component: () => import('pages/warehouse/supplier/index.vue') },
      { path: 'customer', name: 'customer', component: () => import('pages/warehouse/customer/index.vue') },
      { path: 'warehouse', name: 'warehouse', component: () => import('pages/warehouse/warehouse/index.vue') },
      { path: 'show-room', name: 'show-room', component: () => import('pages/warehouse/show-room/index.vue') },
      { path: 'inbound', name: 'inbound', component: () => import('pages/warehouse/inbound/index.vue') },
      { path: 'outbound', name: 'outbound', component: () => import('pages/warehouse/outbound/index.vue') },
      { path: 'product', name: 'product', component: () => import('pages/warehouse/product/index.vue') },
      { path: 'product-show-room', name: 'product-show-room', component: () => import('pages/warehouse/product-show-room/index.vue') },
      { path: 'purchase-order', name: 'purchase-order', component: () => import('pages/warehouse/purchase-order/index.vue') },
      { path: 'receiving', name: 'receiving', component: () => import('pages/warehouse/receiving/index.vue') },
      { path: 'sales-order', name: 'sales-order', component: () => import('pages/warehouse/sales-order/index.vue') },

      { path: 'branch', name: 'branch', component: () => import('pages/warehouse/branch/index.vue') },
      { path: 'branch-type', name: 'branch-type', component: () => import('pages/warehouse/branch/type.vue') },
    ],
    beforeEnter: function (to, from, next) {
      const token = Helper.checkAuth()
      if (!token) {
        next('/')
      } else next()
    }
  },

  // Always leave this as last one,
  // but you can also remove it
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue')
  }
]

export default routes
