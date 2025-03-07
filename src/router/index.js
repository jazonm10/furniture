import { defineRouter } from '#q-app/wrappers'
import { createRouter, createMemoryHistory, createWebHistory, createWebHashHistory } from 'vue-router'
import routes from './routes.js'
import Helper from 'src/helper/index'

/*
 * If not building with SSR mode, you can
 * directly export the Router instantiation;
 *
 * The function below can be async too; either use
 * async/await or return a Promise which resolves
 * with the Router instance.
 */

export default defineRouter(function (/* { store, ssrContext } */) {
  const createHistory = process.env.SERVER
    ? createMemoryHistory
    : (process.env.VUE_ROUTER_MODE === 'history' ? createWebHistory : createWebHashHistory)

  const Router = createRouter({
    scrollBehavior: () => ({ left: 0, top: 0 }),
    routes,

    // Leave this as is and make changes in quasar.conf.js instead!
    // quasar.conf.js -> build -> vueRouterMode
    // quasar.conf.js -> build -> publicPath
    history: createHistory(process.env.VUE_ROUTER_BASE)
  })

  Router.beforeEach((to, from, next) => {
    console.log('to', to)
    var r = Helper.drawer_menu(to)
    if (!r) {
      if (to.path !== '/') {
        console.log('hellow')
        if (to.path === '/about') {
          next()
        } else if (to.path === '/other') {
          next()
        } else {
          next('/dashboard')
          Helper.errrMessage('You have no access in this route, please contact administrator ..!', 'negative', 'report_problem')
        }
      } else {
        next()
      }
    } else {
      next()
    }
  })

  return Router
})
