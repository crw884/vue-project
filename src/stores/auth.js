import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { authApi } from '@/api/auth'
import router from '@/router'

export const useAuthStore = defineStore('auth', () => {
  const token = ref(null)
  const user = ref(null)
  const activeModal = ref(null)

  const isAuthenticated = computed(() => Boolean(token.value))

  const register = async (fullName, email, password) => {
    const res = await authApi.register(fullName, email, password)
    token.value = res.token
    user.value = res.data
  }

  const login = async (email, password) => {
    const res = await authApi.login(email, password)
    token.value = res.token
    user.value = res.data
  }

  const checkAuth = async () => {
    if (!token.value) return
    try {
      user.value = await authApi.getMe()
    } catch {
      logout()
    }
  }

  const logout = () => {
    token.value = null
    user.value = null
    router.push({name: 'mainpage'})
  }

  return {token, user, isAuthenticated, register, login, checkAuth, logout}
},{
  persist: {
    paths: ['token', 'user']
  }
})
