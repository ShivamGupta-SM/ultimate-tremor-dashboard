// Tremor Enhanced Accordion [v1.0.0]
// Improvements: variants (bordered/card/flush), icon support, custom open/close icons, sizes

"use client"

import * as AccordionPrimitives from "@radix-ui/react-accordion"
import { RiAddLine, RiArrowDownSLine, RiSubtractLine } from "@remixicon/react"
import React from "react"
import { tv, type VariantProps } from "tailwind-variants"

import { cx } from "@/lib/utils"

const accordionVariants = tv({
	slots: {
		root: "w-full",
		item: "group/accordion overflow-hidden transition duration-200 ease-out",
		trigger: [
			"flex w-full cursor-pointer items-center justify-between text-left font-medium outline-none transition-colors",
			"text-gray-900 dark:text-gray-50",
			"focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500",
			"disabled:cursor-not-allowed disabled:opacity-50",
		],
		icon: [
			"shrink-0 transition-transform duration-200 ease-out",
			"text-gray-400 dark:text-gray-500",
			"group-hover/accordion:text-gray-600 dark:group-hover/accordion:text-gray-400",
		],
		content:
			"overflow-hidden data-[state=closed]:animate-accordionClose data-[state=open]:animate-accordionOpen",
		contentInner: "text-gray-600 dark:text-gray-300",
	},
	variants: {
		variant: {
			bordered: {
				item: [
					"border-b border-gray-200 dark:border-gray-800",
					"first:rounded-t-lg last:rounded-b-lg last:border-b-0",
				],
				trigger: "py-4",
				contentInner: "pb-4",
			},
			card: {
				item: [
					"mb-2 rounded-lg border border-gray-200 bg-white p-4 last:mb-0",
					"dark:border-gray-800 dark:bg-gray-950",
					"hover:bg-gray-50 dark:hover:bg-gray-900",
					"data-[state=open]:bg-gray-50 dark:data-[state=open]:bg-gray-900",
				],
				trigger: "",
				contentInner: "pt-3",
			},
			flush: {
				item: "",
				trigger: "py-3",
				contentInner: "pb-3",
			},
		},
		size: {
			small: {
				trigger: "text-sm",
				icon: "size-4",
				contentInner: "text-sm",
			},
			medium: {
				trigger: "text-sm",
				icon: "size-5",
				contentInner: "text-sm",
			},
			large: {
				trigger: "text-base",
				icon: "size-5",
				contentInner: "text-base",
			},
		},
	},
	defaultVariants: {
		variant: "bordered",
		size: "medium",
	},
})

type AccordionVariantProps = VariantProps<typeof accordionVariants>

// ============================================
// Accordion Context
// ============================================
type AccordionContextType = AccordionVariantProps & {
	iconType?: "plus" | "chevron"
}

const AccordionContext = React.createContext<AccordionContextType>({
	variant: "bordered",
	size: "medium",
	iconType: "plus",
})

const useAccordionContext = () => React.useContext(AccordionContext)

// ============================================
// Accordion Root
// ============================================
type AccordionBaseProps = AccordionVariantProps & {
	iconType?: "plus" | "chevron"
	className?: string
	children?: React.ReactNode
}

type AccordionSinglePropsType = AccordionBaseProps & {
	type?: "single"
	value?: string
	defaultValue?: string
	onValueChange?: (value: string) => void
	collapsible?: boolean
}

type AccordionMultiplePropsType = AccordionBaseProps & {
	type: "multiple"
	value?: string[]
	defaultValue?: string[]
	onValueChange?: (value: string[]) => void
}

type AccordionProps = AccordionSinglePropsType | AccordionMultiplePropsType

function Accordion({
	variant = "bordered",
	size = "medium",
	iconType = "plus",
	className,
	children,
	...props
}: AccordionProps) {
	const { root } = accordionVariants({ variant, size })

	return (
		<AccordionContext.Provider value={{ variant, size, iconType }}>
			<AccordionPrimitives.Root
				className={root({ class: className })}
				{...(props as React.ComponentPropsWithoutRef<typeof AccordionPrimitives.Root>)}
			>
				{children}
			</AccordionPrimitives.Root>
		</AccordionContext.Provider>
	)
}
Accordion.displayName = "Accordion"

// ============================================
// Accordion Item
// ============================================
const AccordionItem = React.forwardRef<
	React.ElementRef<typeof AccordionPrimitives.Item>,
	React.ComponentPropsWithoutRef<typeof AccordionPrimitives.Item>
>(({ className, ...props }, forwardedRef) => {
	const { variant, size } = useAccordionContext()
	const { item } = accordionVariants({ variant, size })

	return (
		<AccordionPrimitives.Item
			ref={forwardedRef}
			className={item({ class: className })}
			{...props}
		/>
	)
})
AccordionItem.displayName = "AccordionItem"

// ============================================
// Accordion Trigger
// ============================================
interface AccordionTriggerProps
	extends React.ComponentPropsWithoutRef<typeof AccordionPrimitives.Trigger> {
	hideIcon?: boolean
	leadingIcon?: React.ReactNode
}

const AccordionTrigger = React.forwardRef<
	React.ElementRef<typeof AccordionPrimitives.Trigger>,
	AccordionTriggerProps
>(({ className, children, hideIcon = false, leadingIcon, ...props }, forwardedRef) => {
	const { variant, size, iconType } = useAccordionContext()
	const { trigger, icon } = accordionVariants({ variant, size })

	return (
		<AccordionPrimitives.Header className="flex">
			<AccordionPrimitives.Trigger
				ref={forwardedRef}
				className={trigger({ class: className })}
				{...props}
			>
				<div className="flex items-center gap-3">
					{leadingIcon && <span className="text-gray-500 dark:text-gray-400">{leadingIcon}</span>}
					<span>{children}</span>
				</div>
				{!hideIcon && (
					<>
						{iconType === "chevron" ? (
							<RiArrowDownSLine
								className={cx(icon(), "group-data-[state=open]/accordion:rotate-180")}
								aria-hidden="true"
							/>
						) : (
							<>
								<RiAddLine
									className={cx(icon(), "group-data-[state=open]/accordion:hidden")}
									aria-hidden="true"
								/>
								<RiSubtractLine
									className={cx(icon(), "hidden group-data-[state=open]/accordion:block")}
									aria-hidden="true"
								/>
							</>
						)}
					</>
				)}
			</AccordionPrimitives.Trigger>
		</AccordionPrimitives.Header>
	)
})
AccordionTrigger.displayName = "AccordionTrigger"

// ============================================
// Accordion Content
// ============================================
const AccordionContent = React.forwardRef<
	React.ElementRef<typeof AccordionPrimitives.Content>,
	React.ComponentPropsWithoutRef<typeof AccordionPrimitives.Content>
>(({ className, children, ...props }, forwardedRef) => {
	const { variant, size } = useAccordionContext()
	const { content, contentInner } = accordionVariants({ variant, size })

	return (
		<AccordionPrimitives.Content ref={forwardedRef} className={content()} {...props}>
			<div className={contentInner({ class: className })}>{children}</div>
		</AccordionPrimitives.Content>
	)
})
AccordionContent.displayName = "AccordionContent"

// ============================================
// Simple Accordion (all-in-one)
// ============================================
interface SimpleAccordionItem {
	id: string
	title: string
	content: React.ReactNode
	icon?: React.ReactNode
	disabled?: boolean
}

interface SimpleAccordionProps extends Omit<AccordionBaseProps, "children"> {
	items: SimpleAccordionItem[]
	defaultValue?: string | string[]
	multiple?: boolean
}

function SimpleAccordion({
	items,
	defaultValue,
	multiple = false,
	...props
}: SimpleAccordionProps) {
	if (multiple) {
		return (
			<Accordion type="multiple" defaultValue={defaultValue as string[] | undefined} {...props}>
				{items.map((item) => (
					<AccordionItem key={item.id} value={item.id} disabled={item.disabled}>
						<AccordionTrigger leadingIcon={item.icon}>{item.title}</AccordionTrigger>
						<AccordionContent>{item.content}</AccordionContent>
					</AccordionItem>
				))}
			</Accordion>
		)
	}

	return (
		<Accordion
			type="single"
			defaultValue={defaultValue as string | undefined}
			collapsible
			{...props}
		>
			{items.map((item) => (
				<AccordionItem key={item.id} value={item.id} disabled={item.disabled}>
					<AccordionTrigger leadingIcon={item.icon}>{item.title}</AccordionTrigger>
					<AccordionContent>{item.content}</AccordionContent>
				</AccordionItem>
			))}
		</Accordion>
	)
}
SimpleAccordion.displayName = "SimpleAccordion"

// ============================================
// FAQ Accordion
// ============================================
interface FAQItem {
	question: string
	answer: string | React.ReactNode
}

interface FAQAccordionProps extends Omit<AccordionBaseProps, "children"> {
	items: FAQItem[]
	allowMultiple?: boolean
}

function FAQAccordion({
	items,
	allowMultiple = false,
	variant = "card",
	...props
}: FAQAccordionProps) {
	const children = items.map((item, index) => (
		<AccordionItem key={index} value={`faq-${index}`}>
			<AccordionTrigger>{item.question}</AccordionTrigger>
			<AccordionContent>
				{typeof item.answer === "string" ? <p>{item.answer}</p> : item.answer}
			</AccordionContent>
		</AccordionItem>
	))

	if (allowMultiple) {
		return (
			<Accordion type="multiple" variant={variant} {...props}>
				{children}
			</Accordion>
		)
	}

	return (
		<Accordion type="single" collapsible variant={variant} {...props}>
			{children}
		</Accordion>
	)
}
FAQAccordion.displayName = "FAQAccordion"

// ============================================
// Nested Accordion
// ============================================
interface NestedAccordionItem {
	id: string
	title: string
	content?: React.ReactNode
	children?: NestedAccordionItem[]
}

interface NestedAccordionProps extends Omit<AccordionBaseProps, "children"> {
	items: NestedAccordionItem[]
	level?: number
}

// Static padding classes for nested levels (Tailwind can't generate dynamic classes)
const nestedPaddingClasses: Record<number, string> = {
	1: "pl-4",
	2: "pl-8",
	3: "pl-12",
	4: "pl-16",
	5: "pl-20",
}

function NestedAccordion({ items, level = 0, ...props }: NestedAccordionProps) {
	return (
		<Accordion type="multiple" variant={level === 0 ? "bordered" : "flush"} {...props}>
			{items.map((item) => (
				<AccordionItem key={item.id} value={item.id}>
					<AccordionTrigger className={cx(level > 0 && nestedPaddingClasses[level])}>
						{item.title}
					</AccordionTrigger>
					<AccordionContent>
						{item.content}
						{item.children && item.children.length > 0 && (
							<div className="mt-2 pl-4 border-l border-gray-200 dark:border-gray-800">
								<NestedAccordion items={item.children} level={level + 1} />
							</div>
						)}
					</AccordionContent>
				</AccordionItem>
			))}
		</Accordion>
	)
}
NestedAccordion.displayName = "NestedAccordion"

export {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
	accordionVariants,
	FAQAccordion,
	NestedAccordion,
	SimpleAccordion,
	type AccordionProps,
}
