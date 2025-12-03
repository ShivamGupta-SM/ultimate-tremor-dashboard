// Notification state management hook with reducer pattern
'use client'

import * as React from 'react'

export type NotificationType = 'success' | 'error' | 'warning' | 'info'

export type Notification = {
  id: string
  type: NotificationType
  title: string
  description?: string
  duration?: number
  dismissible?: boolean
  action?: {
    label: string
    onClick: () => void
  }
  onDismiss?: () => void
}

type NotificationState = {
  notifications: Notification[]
}

type NotificationAction =
  | { type: 'ADD_NOTIFICATION'; payload: Notification }
  | { type: 'REMOVE_NOTIFICATION'; payload: { id: string } }
  | { type: 'CLEAR_ALL' }

const notificationReducer = (
  state: NotificationState,
  action: NotificationAction,
): NotificationState => {
  switch (action.type) {
    case 'ADD_NOTIFICATION':
      return {
        ...state,
        notifications: [...state.notifications, action.payload],
      }
    case 'REMOVE_NOTIFICATION':
      return {
        ...state,
        notifications: state.notifications.filter((n) => n.id !== action.payload.id),
      }
    case 'CLEAR_ALL':
      return {
        ...state,
        notifications: [],
      }
    default:
      return state
  }
}

const generateId = () => Math.random().toString(36).substring(2, 9)

type NotificationInput = Omit<Notification, 'id'> & { id?: string }

type UseNotificationReturn = {
  notifications: Notification[]
  addNotification: (notification: NotificationInput) => string
  removeNotification: (id: string) => void
  clearAll: () => void
  success: (title: string, options?: Partial<Omit<Notification, 'id' | 'type' | 'title'>>) => string
  error: (title: string, options?: Partial<Omit<Notification, 'id' | 'type' | 'title'>>) => string
  warning: (title: string, options?: Partial<Omit<Notification, 'id' | 'type' | 'title'>>) => string
  info: (title: string, options?: Partial<Omit<Notification, 'id' | 'type' | 'title'>>) => string
}

/**
 * Notification management hook with reducer pattern
 *
 * @param defaultDuration - Default duration in ms before auto-dismiss (default: 5000)
 *
 * @example
 * const { notifications, success, error, removeNotification } = useNotification()
 *
 * // Show success notification
 * success('Changes saved successfully')
 *
 * // Show error with description
 * error('Failed to save', { description: 'Please try again later' })
 *
 * // Show with action button
 * success('File uploaded', {
 *   action: { label: 'View', onClick: () => openFile() }
 * })
 */
export function useNotification(defaultDuration = 5000): UseNotificationReturn {
  const [state, dispatch] = React.useReducer(notificationReducer, { notifications: [] })
  const timersRef = React.useRef<Map<string, NodeJS.Timeout>>(new Map())

  const removeNotification = React.useCallback((id: string) => {
    const timer = timersRef.current.get(id)
    if (timer) {
      clearTimeout(timer)
      timersRef.current.delete(id)
    }
    dispatch({ type: 'REMOVE_NOTIFICATION', payload: { id } })
  }, [])

  const addNotification = React.useCallback(
    (notification: NotificationInput): string => {
      const id = notification.id || generateId()
      const duration = notification.duration ?? defaultDuration

      const newNotification: Notification = {
        ...notification,
        id,
        dismissible: notification.dismissible ?? true,
      }

      dispatch({ type: 'ADD_NOTIFICATION', payload: newNotification })

      if (duration > 0) {
        const timer = setTimeout(() => {
          removeNotification(id)
          notification.onDismiss?.()
        }, duration)
        timersRef.current.set(id, timer)
      }

      return id
    },
    [defaultDuration, removeNotification],
  )

  const clearAll = React.useCallback(() => {
    timersRef.current.forEach((timer) => clearTimeout(timer))
    timersRef.current.clear()
    dispatch({ type: 'CLEAR_ALL' })
  }, [])

  const success = React.useCallback(
    (title: string, options?: Partial<Omit<Notification, 'id' | 'type' | 'title'>>) => {
      return addNotification({ type: 'success', title, ...options })
    },
    [addNotification],
  )

  const error = React.useCallback(
    (title: string, options?: Partial<Omit<Notification, 'id' | 'type' | 'title'>>) => {
      return addNotification({ type: 'error', title, ...options })
    },
    [addNotification],
  )

  const warning = React.useCallback(
    (title: string, options?: Partial<Omit<Notification, 'id' | 'type' | 'title'>>) => {
      return addNotification({ type: 'warning', title, ...options })
    },
    [addNotification],
  )

  const info = React.useCallback(
    (title: string, options?: Partial<Omit<Notification, 'id' | 'type' | 'title'>>) => {
      return addNotification({ type: 'info', title, ...options })
    },
    [addNotification],
  )

  // Cleanup timers on unmount
  React.useEffect(() => {
    return () => {
      timersRef.current.forEach((timer) => clearTimeout(timer))
    }
  }, [])

  return {
    notifications: state.notifications,
    addNotification,
    removeNotification,
    clearAll,
    success,
    error,
    warning,
    info,
  }
}
