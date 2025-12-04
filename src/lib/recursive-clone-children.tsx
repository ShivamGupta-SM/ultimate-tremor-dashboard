import * as React from "react"

type RecursiveCloneChildrenProps = {
	children: React.ReactNode
	isChildrenRecursive?: boolean
	asChild?: boolean
}

/**
 * Recursively clones React children and applies additional props to each element
 *
 * @param children - The children to clone
 * @param props - Additional props to apply to each child element
 * @param isChildrenRecursive - Whether to recursively process nested children (default: true)
 *
 * @example
 * // Apply disabled prop to all form elements
 * const cloned = recursiveCloneChildren(children, { disabled: true })
 *
 * @example
 * // Apply className to direct children only
 * const cloned = recursiveCloneChildren(children, { className: 'my-class' }, false)
 */
export function recursiveCloneChildren<T extends Record<string, unknown>>(
	children: React.ReactNode,
	props: T | ((child: React.ReactElement) => T),
	isChildrenRecursive = true
): React.ReactNode {
	return React.Children.map(children, (child) => {
		if (!React.isValidElement(child)) {
			return child
		}

		const childProps = typeof props === "function" ? props(child) : props

		// If the child has children and we want recursive cloning
		if (
			isChildrenRecursive &&
			child.props &&
			(child.props as RecursiveCloneChildrenProps).children
		) {
			return React.cloneElement(child, {
				...childProps,
				children: recursiveCloneChildren(
					(child.props as RecursiveCloneChildrenProps).children,
					props,
					isChildrenRecursive
				),
			} as React.Attributes)
		}

		return React.cloneElement(child, childProps as React.Attributes)
	})
}

/**
 * Recursively clones React children, adding additional props to components with matched display names.
 *
 * This is useful for compound components where you need to pass props down to specific
 * child components without explicitly threading them through every level.
 *
 * @param children - The node(s) to be cloned.
 * @param additionalProps - The props to add to the matched components.
 * @param displayNames - An array of display names to match components against.
 * @param uniqueId - A unique ID prefix from the parent component to generate stable keys.
 * @param asChild - Indicates whether the parent component uses the Slot component.
 *
 * @returns The cloned node(s) with the additional props applied to the matched components.
 *
 * @example
 * ```tsx
 * // In a compound component like Button with sub-components
 * function Button({ children, disabled, ...props }) {
 *   const id = useId()
 *
 *   return (
 *     <button {...props}>
 *       {recursiveCloneByDisplayName(
 *         children,
 *         { disabled },
 *         ['ButtonIcon', 'ButtonText'],
 *         id
 *       )}
 *     </button>
 *   )
 * }
 *
 * Button.Icon = function ButtonIcon({ disabled, ...props }) {
 *   // Will receive `disabled` prop from parent Button
 *   return <span {...props} style={{ opacity: disabled ? 0.5 : 1 }} />
 * }
 * Button.Icon.displayName = 'ButtonIcon'
 * ```
 */
export function recursiveCloneByDisplayName(
	children: React.ReactNode,
	additionalProps: Record<string, unknown>,
	displayNames: string[],
	uniqueId: string,
	asChild?: boolean
): React.ReactNode | React.ReactNode[] {
	const mappedChildren = React.Children.map(children, (child: React.ReactNode, index) => {
		if (!React.isValidElement(child)) {
			return child
		}

		const displayName = (child.type as React.ComponentType)?.displayName || ""
		const newProps = displayNames.includes(displayName) ? additionalProps : {}

		const childProps = (child as React.ReactElement<RecursiveCloneChildrenProps>).props

		return React.cloneElement(
			child,
			{ ...newProps, key: `${uniqueId}-${index}` },
			recursiveCloneByDisplayName(
				childProps?.children,
				additionalProps,
				displayNames,
				uniqueId,
				childProps?.asChild
			)
		)
	})

	return asChild ? mappedChildren?.[0] : mappedChildren
}

/**
 * Helper hook that creates a unique ID for use with recursiveCloneByDisplayName
 */
export function useStableId(prefix = "rc") {
	const id = React.useId()
	return `${prefix}-${id}`
}
