<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-blue-50 py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-md w-full space-y-8">
      <div class="text-center">
        <router-link to="/" class="inline-flex justify-center">
          <AppLogo size="xl" color="#2563eb" />
        </router-link>
        <h2 class="mt-6 text-3xl font-extrabold text-gray-900">
          Create your account
        </h2>
        <p class="mt-2 text-sm text-gray-600">
          Start managing your contacts today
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

        <form @submit.prevent="handleRegister" class="space-y-5">
          <BaseInput
            v-model="formData.name"
            type="text"
            label="Full Name"
            placeholder="John Doe"
            autocomplete="name"
            required
            :error="errors.name"
          >
            <template #icon>
              <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </template>
          </BaseInput>

          <BaseInput
            v-model="formData.email"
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
            v-model="formData.password"
            type="password"
            label="Password"
            placeholder="At least 6 characters"
            autocomplete="new-password"
            required
            :error="errors.password"
            :show-password-toggle="true"
            hint="Must be at least 6 characters"
          >
            <template #icon>
              <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </template>
          </BaseInput>

          <BaseInput
            v-model="formData.confirmPassword"
            type="password"
            label="Confirm Password"
            placeholder="Repeat your password"
            autocomplete="new-password"
            required
            :error="errors.confirmPassword"
            :show-password-toggle="true"
          >
            <template #icon>
              <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </template>
          </BaseInput>

          <div class="flex items-start">
            <div class="flex items-center h-5">
              <input
                id="terms"
                v-model="formData.acceptTerms"
                type="checkbox"
                class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded cursor-pointer"
              />
            </div>
            <div class="ml-3 text-sm">
              <label for="terms" class="text-gray-700 cursor-pointer">
                I agree to the
                <a href="#" class="font-medium text-blue-600 hover:text-blue-500">Terms of Service</a>
                and
                <a href="#" class="font-medium text-blue-600 hover:text-blue-500">Privacy Policy</a>
              </label>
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
            Create account
          </BaseButton>
        </form>

        <div class="mt-6">
          <div class="relative">
            <div class="absolute inset-0 flex items-center">
              <div class="w-full border-t border-gray-300"></div>
            </div>
            <div class="relative flex justify-center text-sm">
              <span class="px-2 bg-white text-gray-500">Already have an account?</span>
            </div>
          </div>

          <div class="mt-6">
            <router-link
              to="/login"
              class="w-full inline-flex justify-center items-center px-6 py-2.5 border border-gray-300 shadow-sm text-base font-semibold rounded-lg text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200"
            >
              Sign in instead
            </router-link>
          </div>
        </div>
      </BaseCard>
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

const formData = ref({
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
  acceptTerms: false
})

const errors = ref({
  name: '',
  email: '',
  password: '',
  confirmPassword: ''
})

const showAlert = ref(false)
const alertType = ref('error')
const alertMessage = ref('')

const isFormValid = computed(() => {
  return formData.value.name &&
         formData.value.email &&
         formData.value.password &&
         formData.value.confirmPassword &&
         formData.value.password === formData.value.confirmPassword &&
         formData.value.password.length >= 6 &&
         formData.value.acceptTerms
})

const validateForm = () => {
  let isValid = true
  errors.value = { name: '', email: '', password: '', confirmPassword: '' }

  if (!formData.value.name) {
    errors.value.name = 'Name is required'
    isValid = false
  } else if (formData.value.name.length < 2) {
    errors.value.name = 'Name must be at least 2 characters'
    isValid = false
  }

  if (!formData.value.email) {
    errors.value.email = 'Email is required'
    isValid = false
  } else if (!/\S+@\S+\.\S+/.test(formData.value.email)) {
    errors.value.email = 'Please enter a valid email'
    isValid = false
  }

  if (!formData.value.password) {
    errors.value.password = 'Password is required'
    isValid = false
  } else if (formData.value.password.length < 6) {
    errors.value.password = 'Password must be at least 6 characters'
    isValid = false
  }

  if (!formData.value.confirmPassword) {
    errors.value.confirmPassword = 'Please confirm your password'
    isValid = false
  } else if (formData.value.password !== formData.value.confirmPassword) {
    errors.value.confirmPassword = 'Passwords do not match'
    isValid = false
  }

  return isValid
}

const handleRegister = async () => {
  if (!validateForm()) {
    return
  }

  const result = await authStore.register({
    name: formData.value.name,
    email: formData.value.email,
    password: formData.value.password
  })

  if (result.success) {
    router.push('/')
  } else {
    showAlert.value = true
    alertType.value = 'error'
    alertMessage.value = result.error || 'Registration failed. Please try again.'
  }
}
</script>
