import { ref } from 'vue'

const notifications = ref([])
let notificationId = 0

export function useNotification() {
  const notify = ({ type = 'info', title = '', message, duration = 5000 }) => {
    const id = ++notificationId

    const notification = {
      id,
      type,
      title,
      message,
      visible: true
    }

    notifications.value.push(notification)

    if (duration > 0) {
      setTimeout(() => {
        removeNotification(id)
      }, duration)
    }

    return id
  }

  const removeNotification = (id) => {
    const index = notifications.value.findIndex(n => n.id === id)
    if (index !== -1) {
      notifications.value.splice(index, 1)
    }
  }

  const success = (message, title = 'Success') => {
    return notify({ type: 'success', title, message })
  }

  const error = (message, title = 'Error') => {
    return notify({ type: 'error', title, message })
  }

  const warning = (message, title = 'Warning') => {
    return notify({ type: 'warning', title, message })
  }

  const info = (message, title = 'Info') => {
    return notify({ type: 'info', title, message })
  }

  return {
    notifications,
    notify,
    removeNotification,
    success,
    error,
    warning,
    info
  }
}
