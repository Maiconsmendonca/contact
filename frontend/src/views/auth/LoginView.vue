<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-blue-50 py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-md w-full space-y-8">
      <div class="text-center">
        <router-link to="/" class="inline-flex justify-center">
          <AppLogo size="xl" color="#2563eb" />
        </router-link>
        <h2 class="mt-6 text-3xl font-extrabold text-gray-900">
          Welcome back
        </h2>
        <p class="mt-2 text-sm text-gray-600">
          Sign in to access your contacts
        </p>
      </div>

      <BaseCard padding="lg" shadow="xl">
        <BaseAlert
          v-model="showAlert"
          :type="alertType"
          :message="alertMessage"
          :closable="true"
          class="mb-4"
        />

        <form @submit.prevent="handleLogin" class="space-y-6">
          <BaseInput
            v-model="credentials.email"
            type="email"
            label="Email"
            placeholder="your@email.com"
            autocomplete="email"
            required
            :error="errors.email"
          >
            <template #icon>
              <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
              </svg>
            </template>
          </BaseInput>

          <BaseInput
            v-model="credentials.password"
            type="password"
            label="Password"
            placeholder="Enter your password"
            autocomplete="current-password"
            required
            :error="errors.password"
            :show-password-toggle="true"
          >
            <template #icon>
              <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </template>
          </BaseInput>

          <div class="flex items-center justify-between">
            <div class="flex items-center">
              <input
                id="remember-me"
                v-model="credentials.rememberMe"
                type="checkbox"
                class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded cursor-pointer"
              />
              <label for="remember-me" class="ml-2 block text-sm text-gray-700 cursor-pointer">
                Remember me
              </label>
            </div>

            <div class="text-sm">
              <router-link
                to="/forgot-password"
                class="font-medium text-blue-600 hover:text-blue-500 transition-colors"
              >
                Forgot password?
              </router-link>
            </div>
          </div>

          <BaseButton
            type="submit"
            variant="primary"
            size="lg"
            :loading="authStore.loading"
            :disabled="!isFormValid"
            full-width
          >
            Sign in
          </BaseButton>
        </form>

        <div class="mt-6">
          <div class="relative">
            <div class="absolute inset-0 flex items-center">
              <div class="w-full border-t border-gray-300"></div>
            </div>
            <div class="relative flex justify-center text-sm">
              <span class="px-2 bg-white text-gray-500">New to Agenda?</span>
            </div>
          </div>

          <div class="mt-6">
            <router-link
              to="/register"
              class="w-full inline-flex justify-center items-center px-6 py-2.5 border border-gray-300 shadow-sm text-base font-semibold rounded-lg text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200"
            >
              Create an account
            </router-link>
          </div>
        </div>
      </BaseCard>

      <p class="mt-4 text-center text-xs text-gray-500">
        By signing in, you agree to our
        <a href="#" class="text-blue-600 hover:text-blue-500">Terms of Service</a>
        and
        <a href="#" class="text-blue-600 hover:text-blue-500">Privacy Policy</a>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../../stores/auth'
import BaseInput from '../../components/atoms/BaseInput.vue'
import BaseButton from '../../components/atoms/BaseButton.vue'
import BaseCard from '../../components/atoms/BaseCard.vue'
import BaseAlert from '../../components/atoms/BaseAlert.vue'
import AppLogo from '../../components/atoms/AppLogo.vue'

const router = useRouter()
const authStore = useAuthStore()

const credentials = ref({
  email: '',
  password: '',
  rememberMe: false
})

const errors = ref({
  email: '',
  password: ''
})

const showAlert = ref(false)
const alertType = ref('error')
const alertMessage = ref('')

const isFormValid = computed(() => {
  return credentials.value.email &&
         credentials.value.password &&
         credentials.value.password.length >= 6
})

const validateForm = () => {
  let isValid = true
  errors.value = { email: '', password: '' }

  if (!credentials.value.email) {
    errors.value.email = 'Email is required'
    isValid = false
  } else if (!/\S+@\S+\.\S+/.test(credentials.value.email)) {
    errors.value.email = 'Please enter a valid email'
    isValid = false
  }

  if (!credentials.value.password) {
    errors.value.password = 'Password is required'
    isValid = false
  } else if (credentials.value.password.length < 6) {
    errors.value.password = 'Password must be at least 6 characters'
    isValid = false
  }

  return isValid
}

const handleLogin = async () => {
  if (!validateForm()) {
    return
  }

  const result = await authStore.login({
    email: credentials.value.email,
    password: credentials.value.password
  })

  if (result.success) {
    router.push('/')
  } else {
    showAlert.value = true
    alertType.value = 'error'
    alertMessage.value = result.error || 'Invalid email or password'
  }
}
</script>
