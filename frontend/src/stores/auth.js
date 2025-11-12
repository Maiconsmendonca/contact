import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { authService } from '../services/authService'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const token = ref(null)
  const loading = ref(false)
  const error = ref(null)

  const isAuthenticated = computed(() => !!token.value && !!user.value)
  const userName = computed(() => user.value?.name || '')
  const userEmail = computed(() => user.value?.email || '')

  function setAuth(userData, authToken) {
    user.value = userData
    token.value = authToken
    localStorage.setItem('auth_token', authToken)
    localStorage.setItem('user', JSON.stringify(userData))
  }

  function clearAuth() {
    user.value = null
    token.value = null
    localStorage.removeItem('auth_token')
    localStorage.removeItem('user')
  }

  function loadStoredAuth() {
    const storedToken = localStorage.getItem('auth_token')
    const storedUser = localStorage.getItem('user')

    if (storedToken && storedUser) {
      try {
        token.value = storedToken
        user.value = JSON.parse(storedUser)
      } catch (e) {
        clearAuth()
      }
    }
  }

  async function login(credentials) {
    loading.value = true
    error.value = null

    try {
      const response = await authService.login(credentials)
      setAuth(response.user, response.token)
      return { success: true }
    } catch (err) {
      error.value = err.response?.data?.message || 'Login failed. Please try again.'
      return {
        success: false,
        error: error.value
      }
    } finally {
      loading.value = false
    }
  }

  async function register(userData) {
    loading.value = true
    error.value = null

    try {
      const response = await authService.register(userData)
      setAuth(response.user, response.token)
      return { success: true }
    } catch (err) {
      error.value = err.response?.data?.message || 'Registration failed. Please try again.'
      return {
        success: false,
        error: error.value
      }
    } finally {
      loading.value = false
    }
  }

  async function logout() {
    loading.value = true
    try {
      await authService.logout()
    } catch (err) {
      console.error('Logout error:', err)
    } finally {
      clearAuth()
      loading.value = false
    }
  }

  async function forgotPassword(email) {
    loading.value = true
    error.value = null

    try {
      await authService.forgotPassword(email)
      return {
        success: true,
        message: 'Password reset instructions have been sent to your email.'
      }
    } catch (err) {
      error.value = err.response?.data?.message || 'Failed to send reset email. Please try again.'
      return {
        success: false,
        error: error.value
      }
    } finally {
      loading.value = false
    }
  }

  async function fetchCurrentUser() {
    if (!token.value) return

    loading.value = true
    try {
      const userData = await authService.getCurrentUser()
      user.value = userData
      localStorage.setItem('user', JSON.stringify(userData))
    } catch (err) {
      console.error('Failed to fetch user:', err)
      clearAuth()
    } finally {
      loading.value = false
    }
  }

  loadStoredAuth()

  return {
    user,
    token,
    loading,
    error,
    isAuthenticated,
    userName,
    userEmail,
    login,
    register,
    logout,
    forgotPassword,
    fetchCurrentUser,
    clearAuth
  }
})
