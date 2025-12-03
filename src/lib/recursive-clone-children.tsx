// Utility for recursively cloning React children with props
import * as React from 'react'

type RecursiveCloneChildrenProps = {
  children: React.ReactNode
  isChildrenRecursive?: boolean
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
  isChildrenRecursive = true,
): React.ReactNode {
  return React.Children.map(children, (child) => {
    if (!React.isValidElement(child)) {
      return child
    }

    const childProps = typeof props === 'function' ? props(child) : props

    // If the child has children and we want recursive cloning
    if (isChildrenRecursive && child.props && (child.props as RecursiveCloneChildrenProps).children) {
      return React.cloneElement(child, {
        ...childProps,
        children: recursiveCloneChildren(
          (child.props as RecursiveCloneChildrenProps).children,
          props,
          isChildrenRecursive,
        ),
      } as React.Attributes)
    }

    return React.cloneElement(child, childProps as React.Attributes)
  })
}
