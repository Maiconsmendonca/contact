<template>
  <div :class="containerClasses">
    <div :class="spinnerClasses" :style="spinnerStyle">
      <div class="spinner-circle"></div>
    </div>
    <p v-if="text" class="mt-3 text-gray-600 text-sm font-medium">{{ text }}</p>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  size: {
    type: String,
    default: 'md',
    validator: (value) => ['sm', 'md', 'lg', 'xl'].includes(value)
  },
  text: {
    type: String,
    default: ''
  },
  centered: {
    type: Boolean,
    default: false
  },
  color: {
    type: String,
    default: '#3B82F6'
  }
})

const containerClasses = computed(() => {
  const baseClasses = 'inline-flex flex-col items-center justify-center'
  const centeredClass = props.centered ? 'w-full min-h-[200px]' : ''
  return [baseClasses, centeredClass].filter(Boolean).join(' ')
})

const spinnerClasses = computed(() => {
  return 'relative spinner-container'
})

const spinnerStyle = computed(() => {
  const sizeMap = {
    sm: '24px',
    md: '40px',
    lg: '56px',
    xl: '72px'
  }
  return {
    width: sizeMap[props.size],
    height: sizeMap[props.size]
  }
})
</script>

<style scoped>
.spinner-container {
  display: inline-block;
  position: relative;
}

.spinner-circle {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  border: 3px solid rgba(59, 130, 246, 0.2);
  border-top-color: v-bind(color);
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
