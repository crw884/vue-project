import { createRouter, createWebHistory } from 'vue-router'

import MainPageView from "@/views/MainPageView.vue";
import GroupsView from "@/views/GroupsView.vue";
import PostsView from "@/views/PostsView.vue";
import UsersView from "@/views/UsersView.vue";

import { useAuthStore } from '@/stores/auth'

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
    component: PostsView
  },
  {
    path: '/posts/create',
    name: 'createPost',
    component: PostsView,
    meta: { requiresAuth: true },
  },
  {
    path: '/groups/create',
    name: 'createGroup',
    component: PostsView,
    meta: { requiresAuth: true },
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

router.beforeEach((to) => {
  const authStore = useAuthStore()

  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    return { name: 'catalog' }
  }
})

export default router
