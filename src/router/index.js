import { createRouter, createWebHistory, createWebHashHistory } from 'vue-router'

import MainPageView from "@/views/MainPageView.vue";
import GroupsView from "@/views/GroupsView.vue";
import GroupView from "@/views/GroupView.vue";
import UsersView from "@/views/UsersView.vue";

import { useAuthStore } from '@/stores/auth'
import GroupCreateView from "@/views/GroupCreateView.vue";
import PostCreateView from "@/views/PostCreateView.vue";

const routes = [
  {
    path: '/',
    name: 'mainpage',
    component: MainPageView
  },
  {
    path: '/groups',
    name: 'groups',
    component: GroupsView
  },
  {
    path: '/users',
    name: 'users',
    component: UsersView,
  },
  {
    path: '/groups/:id',
    name: 'posts',
    component: GroupView
  },
  {
    path: '/groups/:id/create',
    name: 'post-create',
    component: PostCreateView,
    meta: { requiresAuth: true },
  },
  {
    path: '/groups/create',
    name: 'group-create',
    component: GroupCreateView,
    meta: { requiresAuth: true },
  },
]

const router = createRouter({
  history: createWebHashHistory(), //createWebHistory(import.meta.env.BASE_URL),
  routes
})

router.beforeEach((to) => {
  const authStore = useAuthStore()

  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    return { name: 'catalog' }
  }
})

export default router
