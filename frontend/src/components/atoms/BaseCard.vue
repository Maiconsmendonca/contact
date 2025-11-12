<template>
  <div :class="cardClasses">
    <div v-if="$slots.header" class="px-6 py-4 border-b border-gray-200">
      <slot name="header" />
    </div>

    <div :class="bodyClasses">
      <slot />
    </div>

    <div v-if="$slots.footer" class="px-6 py-4 bg-gray-50 border-t border-gray-200 rounded-b-xl">
      <slot name="footer" />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  padding: {
    type: String,
    default: 'normal',
    validator: (value) => ['none', 'sm', 'normal', 'lg'].includes(value)
  },
  shadow: {
    type: String,
    default: 'normal',
    validator: (value) => ['none', 'sm', 'normal', 'lg', 'xl'].includes(value)
  },
  hover: {
    type: Boolean,
    default: false
  }
})

const cardClasses = computed(() => {
  const baseClasses = 'bg-white rounded-xl border border-gray-100 transition-all duration-200'

  const shadowClasses = {
    none: '',
    sm: 'shadow-sm',
    normal: 'shadow-md',
    lg: 'shadow-lg',
    xl: 'shadow-xl'
  }

  const hoverClass = props.hover ? 'hover:shadow-xl hover:border-gray-200 cursor-pointer' : ''

  return [
    baseClasses,
    shadowClasses[props.shadow],
    hoverClass
  ].filter(Boolean).join(' ')
})

const bodyClasses = computed(() => {
  const paddingClasses = {
    none: '',
    sm: 'px-4 py-3',
    normal: 'px-6 py-5',
    lg: 'px-8 py-6'
  }

  return paddingClasses[props.padding]
})
</script>
