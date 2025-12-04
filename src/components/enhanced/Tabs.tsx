// Tremor Enhanced Tabs [v1.0.0]
// Improvements: animated indicator, icon support, sizes, auto-scroll

"use client"

import * as TabsPrimitives from "@radix-ui/react-tabs"
import React from "react"
import { tv, type VariantProps } from "tailwind-variants"

import { cx, focusRing } from "@/lib/utils"

const tabsVariants = tv({
	slots: {
		list: "relative flex items-center",
		trigger: [
			"relative inline-flex items-center justify-center whitespace-nowrap font-medium outline-none transition-all",
			"text-gray-500 dark:text-gray-400",
			"hover:text-gray-700 dark:hover:text-gray-300",
			"data-[state=active]:text-gray-900 dark:data-[state=active]:text-gray-50",
			"disabled:pointer-events-none disabled:opacity-50",
			focusRing,
		],
		icon: [
			"shrink-0 transition-colors",
			"text-gray-400 dark:text-gray-500",
			"group-hover/tab:text-gray-500 dark:group-hover/tab:text-gray-400",
			"group-data-[state=active]/tab:text-blue-500 dark:group-data-[state=active]/tab:text-blue-400",
		],
		indicator: "absolute transition-all duration-300 ease-out",
		content: "outline-none",
	},
	variants: {
		variant: {
			line: {
				list: "gap-6 border-b border-gray-200 dark:border-gray-800",
				trigger: "-mb-px border-b-2 border-transparent pb-3 data-[state=active]:border-blue-500",
				indicator: "-bottom-px left-0 h-0.5 bg-blue-500",
			},
			solid: {
				list: "gap-1 rounded-lg bg-gray-100 p-1 dark:bg-gray-900",
				trigger: [
					"rounded-md px-3 ring-1 ring-transparent",
					"data-[state=active]:bg-white data-[state=active]:shadow-sm dark:data-[state=active]:bg-gray-800",
				],
				indicator: "rounded-md bg-white shadow-sm dark:bg-gray-800",
			},
			underline: {
				list: "gap-4",
				trigger: "pb-2 data-[state=active]:text-blue-600 dark:data-[state=active]:text-blue-400",
				indicator: "-bottom-px left-0 h-0.5 rounded-full bg-blue-500",
			},
		},
		size: {
			small: {
				trigger: "text-sm",
				icon: "size-4",
			},
			medium: {
				trigger: "text-sm",
				icon: "size-5",
			},
			large: {
				trigger: "text-base",
				icon: "size-5",
			},
		},
	},
	compoundVariants: [
		{
			variant: "line",
			size: "small",
			class: {
				trigger: "gap-1.5 py-2",
			},
		},
		{
			variant: "line",
			size: "medium",
			class: {
				trigger: "gap-2 py-3",
			},
		},
		{
			variant: "line",
			size: "large",
			class: {
				trigger: "gap-2 py-3.5",
			},
		},
		{
			variant: "solid",
			size: "small",
			class: {
				trigger: "h-7 gap-1.5 px-2.5",
			},
		},
		{
			variant: "solid",
			size: "medium",
			class: {
				trigger: "h-8 gap-2 px-3",
			},
		},
		{
			variant: "solid",
			size: "large",
			class: {
				trigger: "h-9 gap-2 px-4",
			},
		},
		{
			variant: "underline",
			size: "small",
			class: {
				trigger: "gap-1.5",
			},
		},
		{
			variant: "underline",
			size: "medium",
			class: {
				trigger: "gap-2",
			},
		},
		{
			variant: "underline",
			size: "large",
			class: {
				trigger: "gap-2",
			},
		},
	],
	defaultVariants: {
		variant: "line",
		size: "medium",
	},
})

type TabsContextType = VariantProps<typeof tabsVariants> & {
	animated?: boolean
}

const TabsContext = React.createContext<TabsContextType>({
	variant: "line",
	size: "medium",
	animated: true,
})

const useTabsContext = () => React.useContext(TabsContext)

// ============================================
// Tabs Root
// ============================================
interface TabsProps
	extends Omit<React.ComponentPropsWithoutRef<typeof TabsPrimitives.Root>, "orientation">,
		TabsContextType {}

const Tabs = ({
	variant = "line",
	size = "medium",
	animated = true,
	children,
	...props
}: TabsProps) => {
	return (
		<TabsContext.Provider value={{ variant, size, animated }}>
			<TabsPrimitives.Root {...props}>{children}</TabsPrimitives.Root>
		</TabsContext.Provider>
	)
}
Tabs.displayName = "Tabs"

// ============================================
// Tabs List
// ============================================
interface TabsListProps extends React.ComponentPropsWithoutRef<typeof TabsPrimitives.List> {
	wrapperClassName?: string
}

const TabsList = React.forwardRef<React.ElementRef<typeof TabsPrimitives.List>, TabsListProps>(
	({ className, wrapperClassName, children, ...props }, forwardedRef) => {
		const { variant, size, animated } = useTabsContext()
		const { list, indicator } = tabsVariants({ variant, size })

		const [indicatorStyle, setIndicatorStyle] = React.useState({ width: 0, left: 0, opacity: 0 })
		const listRef = React.useRef<HTMLDivElement>(null)
		const wrapperRef = React.useRef<HTMLDivElement>(null)
		const scrollTimeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null)

		// Update indicator position when active tab changes
		React.useEffect(() => {
			const listEl = listRef.current
			if (!listEl || !animated) return

			const updateIndicator = () => {
				const activeTab = listEl.querySelector('[data-state="active"]') as HTMLElement
				if (activeTab) {
					setIndicatorStyle({
						width: activeTab.offsetWidth,
						left: activeTab.offsetLeft,
						opacity: 1,
					})

					// Debounced auto-scroll to active tab for better performance
					const wrapper = wrapperRef.current
					if (wrapper) {
						// Clear any pending scroll
						if (scrollTimeoutRef.current) {
							clearTimeout(scrollTimeoutRef.current)
						}
						// Debounce scroll by 100ms to prevent jank
						scrollTimeoutRef.current = setTimeout(() => {
							const containerWidth = wrapper.clientWidth
							const scrollPosition =
								activeTab.offsetLeft - containerWidth / 2 + activeTab.offsetWidth / 2
							wrapper.scrollTo({ left: scrollPosition, behavior: "smooth" })
						}, 100)
					}
				}
			}

			// Initial update
			updateIndicator()

			// Watch for changes
			const observer = new MutationObserver(updateIndicator)
			observer.observe(listEl, { attributes: true, subtree: true, attributeFilter: ["data-state"] })

			return () => {
				observer.disconnect()
				if (scrollTimeoutRef.current) {
					clearTimeout(scrollTimeoutRef.current)
				}
			}
		}, [animated])

		return (
			<div
				ref={wrapperRef}
				className={cx(
					"relative overflow-x-auto overflow-y-hidden overscroll-contain",
					wrapperClassName
				)}
			>
				<TabsPrimitives.List
					ref={(node) => {
						// Handle both refs
						if (typeof forwardedRef === "function") {
							forwardedRef(node)
						} else if (forwardedRef) {
							forwardedRef.current = node
						}
						;(listRef as React.MutableRefObject<HTMLDivElement | null>).current = node
					}}
					className={list({ class: className })}
					{...props}
				>
					{children}
					{/* Animated indicator for line/underline variants */}
					{animated && (variant === "line" || variant === "underline") && (
						<div
							className={indicator()}
							style={{
								transform: `translateX(${indicatorStyle.left}px)`,
								width: `${indicatorStyle.width}px`,
								opacity: indicatorStyle.opacity,
							}}
							aria-hidden="true"
						/>
					)}
				</TabsPrimitives.List>
			</div>
		)
	}
)
TabsList.displayName = "TabsList"

// ============================================
// Tabs Trigger
// ============================================
const TabsTrigger = React.forwardRef<
	React.ElementRef<typeof TabsPrimitives.Trigger>,
	React.ComponentPropsWithoutRef<typeof TabsPrimitives.Trigger>
>(({ className, children, ...props }, forwardedRef) => {
	const { variant, size } = useTabsContext()
	const { trigger } = tabsVariants({ variant, size })

	return (
		<TabsPrimitives.Trigger
			ref={forwardedRef}
			className={cx("group/tab", trigger({ class: className }))}
			{...props}
		>
			{children}
		</TabsPrimitives.Trigger>
	)
})
TabsTrigger.displayName = "TabsTrigger"

// ============================================
// Tabs Icon
// ============================================
function TabsIcon<T extends React.ElementType = "span">({
	as,
	className,
	...rest
}: {
	as?: T
	className?: string
} & Omit<React.ComponentPropsWithoutRef<T>, "as" | "className">) {
	const Component = as || "span"
	const { variant, size } = useTabsContext()
	const { icon } = tabsVariants({ variant, size })

	return <Component className={icon({ class: className })} aria-hidden="true" {...rest} />
}
TabsIcon.displayName = "TabsIcon"

// ============================================
// Tabs Content
// ============================================
const TabsContent = React.forwardRef<
	React.ElementRef<typeof TabsPrimitives.Content>,
	React.ComponentPropsWithoutRef<typeof TabsPrimitives.Content>
>(({ className, ...props }, forwardedRef) => {
	const { content } = tabsVariants()

	return (
		<TabsPrimitives.Content
			ref={forwardedRef}
			className={cx(content(), focusRing, className)}
			{...props}
		/>
	)
})
TabsContent.displayName = "TabsContent"

export { Tabs, TabsContent, TabsIcon, TabsList, TabsTrigger, tabsVariants }
