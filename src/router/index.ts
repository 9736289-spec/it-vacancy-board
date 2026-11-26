import { createRouter, createWebHistory } from 'vue-router'
import VacanciesView from '@/views/VacanciesView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),

  routes: [
    {
      path: '/',
      name: 'vacancies',
      component: VacanciesView,
    },
    {
      path: '/vacancies/:id',
      name: 'vacancy-details',
      component: () => import('@/views/VacancyDetailsView.vue'),
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('@/views/LoginView.vue'),
    },
    {
      path: '/hr',
      component: () => import('@/views/HrView.vue'),
      meta: { requiresAuth: true },

      children: [
        {
          path: '',
          redirect: '/hr/profile',
        },
        {
          path: 'profile',
          name: 'hr-profile',
          component: () => import('@/views/HrProfileView.vue'),
        },
        {
          path: 'post-vacancy',
          name: 'post-vacancy',
          component: () => import('@/views/PostVacancyView.vue'),
        },
      ],
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/views/NotFoundView.vue'),
    },
  ],
})

router.beforeEach((to) => {
  if (to.meta.requiresAuth && !sessionStorage.getItem('hrEmail')) {
    return {
      name: 'login',
      query: { redirect: to.fullPath },
    }
  }
})

export default router
