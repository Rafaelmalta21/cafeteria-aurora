import { useEffect, useCallback } from 'react'

export function useKeyboardShortcuts(shortcuts) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      // Ignora se está digitando em input/textarea/select
      const target = event.target
      const isInput = target.tagName === 'INPUT' || 
                      target.tagName === 'TEXTAREA' || 
                      target.tagName === 'SELECT' ||
                      target.isContentEditable

      for (const [key, handler] of Object.entries(shortcuts)) {
        const [modifiers, mainKey] = key.split('+').map(k => k.trim())
        
        const ctrlPressed = modifiers.includes('ctrl') || modifiers.includes('cmd') || modifiers.includes('meta')
        const shiftPressed = modifiers.includes('shift')
        const altPressed = modifiers.includes('alt')
        
        const isMainKey = event.key.toLowerCase() === mainKey.toLowerCase() || 
                          event.code === mainKey
        
        const modsMatch = 
          (ctrlPressed === (event.ctrlKey || event.metaKey)) &&
          (shiftPressed === event.shiftKey) &&
          (altPressed === event.altKey)

        if (isMainKey && modsMatch && !isInput) {
          event.preventDefault()
          handler(event)
          break
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [shortcuts])
}

export function useGlobalShortcuts({ onSearch, onCloseModals, onNewItem }) {
  useKeyboardShortcuts({
    'cmd+k': onSearch,
    'ctrl+k': onSearch,
    'escape': onCloseModals,
    'cmd+n': onNewItem,
    'ctrl+n': onNewItem,
  })
}