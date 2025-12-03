// Polymorphic component types for type-safe "as" prop pattern
import type React from "react"

/**
 * The "as" prop type that allows specifying which HTML element or component to render
 */
type AsProp<T extends React.ElementType> = {
	as?: T
}

/**
 * Props to omit when extending with polymorphic props
 */
type PropsToOmit<T extends React.ElementType, P> = keyof (AsProp<T> & P)

/**
 * Base polymorphic component prop type
 */
type PolymorphicComponentProp<T extends React.ElementType, Props = {}> = React.PropsWithChildren<
	Props & AsProp<T>
> &
	Omit<React.ComponentPropsWithoutRef<T>, PropsToOmit<T, Props>>

/**
 * Polymorphic ref type
 */
export type PolymorphicRef<T extends React.ElementType> = React.ComponentPropsWithRef<T>["ref"]

/**
 * Polymorphic component prop type with ref forwarding
 */
type PolymorphicComponentPropWithRef<
	T extends React.ElementType,
	Props = {},
> = PolymorphicComponentProp<T, Props> & { ref?: PolymorphicRef<T> }

/**
 * Full polymorphic props type with ref support
 * Use this when creating components that support the "as" prop pattern with refs
 *
 * @example
 * type ButtonProps<T extends React.ElementType> = PolymorphicComponentPropsWithRef<T, { variant?: 'primary' | 'secondary' }>
 */
export type PolymorphicComponentPropsWithRef<
	T extends React.ElementType,
	P = {},
> = PolymorphicComponentPropWithRef<T, P>

/**
 * Polymorphic props type without ref support
 * Use this for simpler components that don't need ref forwarding
 */
export type PolymorphicComponentProps<
	T extends React.ElementType,
	P = {},
> = PolymorphicComponentProp<T, P>

/**
 * Generic polymorphic component type
 * Use this to type the component itself
 *
 * @example
 * const Button: PolymorphicComponent<ButtonOwnProps> = React.forwardRef(...)
 */
export type PolymorphicComponent<P> = <T extends React.ElementType>(
	props: PolymorphicComponentPropsWithRef<T, P>
) => React.ReactNode
