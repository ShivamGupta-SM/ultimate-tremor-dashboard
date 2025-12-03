// Tab observer hook for tracking active tab indicator position
'use client'

import * as React from 'react'

type TabIndicatorStyle = {
  width: number
  left: number
}

/**
 * Hook for observing tab element changes and calculating indicator position
 * Uses ResizeObserver and MutationObserver for accurate tracking
 *
 * @param activeValue - The currently active tab value
 * @param containerRef - Ref to the tabs container element
 *
 * @returns Object containing the indicator style (width and left position)
 *
 * @example
 * const containerRef = React.useRef<HTMLDivElement>(null)
 * const { indicatorStyle } = useTabObserver(activeTab, containerRef)
 *
 * return (
 *   <div ref={containerRef} className="relative">
 *     <div
 *       className="absolute bottom-0 h-0.5 bg-primary transition-all"
 *       style={{ width: indicatorStyle.width, left: indicatorStyle.left }}
 *     />
 *     {tabs.map(tab => (
 *       <button key={tab.value} data-value={tab.value}>
 *         {tab.label}
 *       </button>
 *     ))}
 *   </div>
 * )
 */
export function useTabObserver(
  activeValue: string,
  containerRef: React.RefObject<HTMLElement | null>,
): { indicatorStyle: TabIndicatorStyle } {
  const [indicatorStyle, setIndicatorStyle] = React.useState<TabIndicatorStyle>({
    width: 0,
    left: 0,
  })

  React.useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const updateIndicator = () => {
      const activeTab = container.querySelector(`[data-value="${activeValue}"]`) as HTMLElement
      if (activeTab) {
        const containerRect = container.getBoundingClientRect()
        const tabRect = activeTab.getBoundingClientRect()
        setIndicatorStyle({
          width: tabRect.width,
          left: tabRect.left - containerRect.left,
        })
      }
    }

    // Initial update
    updateIndicator()

    // Observe resize changes
    const resizeObserver = new ResizeObserver(updateIndicator)
    resizeObserver.observe(container)

    // Observe DOM changes (e.g., when tabs are added/removed)
    const mutationObserver = new MutationObserver(updateIndicator)
    mutationObserver.observe(container, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['data-value'],
    })

    return () => {
      resizeObserver.disconnect()
      mutationObserver.disconnect()
    }
  }, [activeValue, containerRef])

  return { indicatorStyle }
}
