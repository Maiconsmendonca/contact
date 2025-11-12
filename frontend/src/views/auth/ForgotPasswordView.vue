<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-blue-50 py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-md w-full space-y-8">
      <div class="text-center">
        <router-link to="/" class="inline-flex justify-center">
          <AppLogo size="xl" color="#2563eb" />
        </router-link>
        <h2 class="mt-6 text-3xl font-extrabold text-gray-900">
          Reset your password
        </h2>
        <p class="mt-2 text-sm text-gray-600">
          Enter your email and we'll send you instructions to reset your password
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

        <form v-if="!emailSent" @submit.prevent="handleSubmit" class="space-y-6">
          <BaseInput
            v-model="email"
            type="email"
            label="Email address"
            placeholder="your@email.com"
            autocomplete="email"
            required
            :error="emailError"
          >
            <template #icon>
              <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
              </svg>
            </template>
          </BaseInput>

          <BaseButton
            type="submit"
            variant="primary"
            size="lg"
            :loading="authStore.loading"
            :disabled="!isFormValid"
            full-width
          >
            Send reset instructions
          </BaseButton>

          <div class="text-center">
            <router-link
              to="/login"
              class="text-sm font-medium text-blue-600 hover:text-blue-500 transition-colors inline-flex items-center"
            >
              <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to sign in
            </router-link>
          </div>
        </form>

        <div v-else class="text-center py-4">
          <div class="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-4">
            <svg class="h-8 w-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <h3 class="text-lg font-semibold text-gray-900 mb-2">Check your email</h3>
          <p class="text-sm text-gray-600 mb-6">
            We've sent password reset instructions to<br />
            <span class="font-medium text-gray-900">{{ email }}</span>
          </p>
          <p class="text-xs text-gray-500 mb-4">
            Didn't receive the email? Check your spam folder or
          </p>
          <BaseButton
            variant="ghost"
            size="md"
            @click="resetForm"
            :disabled="resendCooldown > 0"
          >
            {{ resendCooldown > 0 ? `Resend in ${resendCooldown}s` : 'Resend email' }}
          </BaseButton>
          <div class="mt-6 pt-6 border-t border-gray-200">
            <router-link
              to="/login"
              class="text-sm font-medium text-blue-600 hover:text-blue-500 transition-colors inline-flex items-center"
            >
              <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to sign in
            </router-link>
          </div>
        </div>
      </BaseCard>

      <p class="mt-4 text-center text-xs text-gray-500">
        Need help?
        <a href="#" class="text-blue-600 hover:text-blue-500">Contact support</a>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useAuthStore } from '../../stores/auth'
import BaseInput from '../../components/atoms/BaseInput.vue'
import BaseButton from '../../components/atoms/BaseButton.vue'
import BaseCard from '../../components/atoms/BaseCard.vue'
import BaseAlert from '../../components/atoms/BaseAlert.vue'
import AppLogo from '../../components/atoms/AppLogo.vue'

const authStore = useAuthStore()

const email = ref('')
const emailError = ref('')
const emailSent = ref(false)
const showAlert = ref(false)
const alertType = ref('error')
const alertMessage = ref('')
const resendCooldown = ref(0)

const isFormValid = computed(() => {
  return email.value && /\S+@\S+\.\S+/.test(email.value)
})

const validateEmail = () => {
  emailError.value = ''

  if (!email.value) {
    emailError.value = 'Email is required'
    return false
  }

  if (!/\S+@\S+\.\S+/.test(email.value)) {
    emailError.value = 'Please enter a valid email address'
    return false
  }

  return true
}

const startResendCooldown = () => {
  resendCooldown.value = 60
  const interval = setInterval(() => {
    resendCooldown.value--
    if (resendCooldown.value <= 0) {
      clearInterval(interval)
    }
  }, 1000)
}

const handleSubmit = async () => {
  if (!validateEmail()) {
    return
  }

  const result = await authStore.forgotPassword(email.value)

  if (result.success) {
    emailSent.value = true
    startResendCooldown()
  } else {
    showAlert.value = true
    alertType.value = 'error'
    alertMessage.value = result.error || 'Failed to send reset email. Please try again.'
  }
}

const resetForm = () => {
  if (resendCooldown.value > 0) return

  emailSent.value = false
  showAlert.value = false
  handleSubmit()
}

watch(email, () => {
  if (emailError.value) {
    validateEmail()
  }
})
</script>
