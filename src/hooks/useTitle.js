import { useCallback, useEffect } from 'react'

export function useTitle() {
  const updateTitle = useCallback((title) => {
    if (window.__CAFE_AURORA__) {
      window.__CAFE_AURORA__.updateTitle(title)
    } else {
      document.title = title ? `${title} | ${document.title.split('|')[1]?.trim() || 'Café Aurora'}` : document.title
    }
  }, [])

  const updateFavicon = useCallback((href) => {
    if (href && window.__CAFE_AURORA__) {
      window.__CAFE_AURORA__.updateFavicon(href)
    }
  }, [])

  return { updateTitle, updateFavicon }
}

export function useTitleEffect(title) {
  useEffect(() => {
    if (title) {
      if (window.__CAFE_AURORA__) {
        window.__CAFE_AURORA__.updateTitle(title)
      } else {
        document.title = title ? `${title} | ${document.title.split('|')[1]?.trim() || 'Café Aurora'}` : document.title
      }
    }
  }, [title])
}