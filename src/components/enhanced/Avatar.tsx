// Tremor Enhanced Avatar [v1.0.0]
// New component: sizes, status indicator, fallback initials, avatar group, stacked avatars

"use client"

import React from "react"
import { tv, type VariantProps } from "tailwind-variants"

import { cx } from "@/lib/utils"

const avatarVariants = tv({
	slots: {
		root: "relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-gray-200 dark:bg-gray-800",
		image: "size-full object-cover",
		fallback:
			"flex size-full items-center justify-center font-medium text-gray-600 dark:text-gray-300",
		status: "absolute z-10 box-border rounded-full border-2 border-white dark:border-gray-950",
	},
	variants: {
		size: {
			xs: {
				root: "size-6",
				fallback: "text-[10px]",
				status: "size-2",
			},
			small: {
				root: "size-8",
				fallback: "text-xs",
				status: "size-2.5",
			},
			medium: {
				root: "size-10",
				fallback: "text-sm",
				status: "size-3",
			},
			large: {
				root: "size-12",
				fallback: "text-base",
				status: "size-3.5",
			},
			xl: {
				root: "size-16",
				fallback: "text-lg",
				status: "size-4",
			},
			"2xl": {
				root: "size-20",
				fallback: "text-xl",
				status: "size-5",
			},
		},
		statusPosition: {
			"bottom-right": {
				status: "bottom-[5%] right-[5%]",
			},
			"bottom-left": {
				status: "bottom-[5%] left-[5%]",
			},
			"top-right": {
				status: "right-[5%] top-[5%]",
			},
			"top-left": {
				status: "left-[5%] top-[5%]",
			},
		},
		statusColor: {
			online: {
				status: "bg-emerald-500",
			},
			offline: {
				status: "bg-gray-400",
			},
			busy: {
				status: "bg-red-500",
			},
			away: {
				status: "bg-yellow-500",
			},
		},
		shape: {
			circle: {
				root: "rounded-full",
			},
			square: {
				root: "rounded-lg",
			},
		},
	},
	defaultVariants: {
		size: "medium",
		statusPosition: "bottom-right",
		shape: "circle",
	},
})

type AvatarVariantProps = VariantProps<typeof avatarVariants>

// ============================================
// Avatar
// ============================================
interface AvatarProps extends React.HTMLAttributes<HTMLDivElement>, AvatarVariantProps {
	src?: string
	alt?: string
	name?: string
	showStatus?: boolean
}

const Avatar = React.forwardRef<HTMLDivElement, AvatarProps>(
	(
		{
			src,
			alt,
			name,
			size = "medium",
			shape = "circle",
			statusColor,
			statusPosition = "bottom-right",
			showStatus = false,
			className,
			...props
		},
		forwardedRef
	) => {
		const [imageError, setImageError] = React.useState(false)
		const { root, image, fallback, status } = avatarVariants({
			size,
			shape,
			statusColor,
			statusPosition,
		})

		const getInitials = (name: string) => {
			const parts = name.trim().split(" ")
			if (parts.length === 1) {
				return parts[0].charAt(0).toUpperCase()
			}
			return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase()
		}

		return (
			<div ref={forwardedRef} className={root({ class: className })} {...props}>
				{src && !imageError ? (
					<img
						src={src}
						alt={alt || name || "Avatar"}
						className={image()}
						onError={() => setImageError(true)}
					/>
				) : (
					<span className={fallback()}>{name ? getInitials(name) : "?"}</span>
				)}
				{showStatus && statusColor && <span className={status()} />}
			</div>
		)
	}
)
Avatar.displayName = "Avatar"

// ============================================
// Avatar with Badge
// ============================================
interface AvatarWithBadgeProps extends AvatarProps {
	badge?: React.ReactNode
	badgePosition?: "bottom-right" | "bottom-left" | "top-right" | "top-left"
}

function AvatarWithBadge({
	badge,
	badgePosition = "bottom-right",
	className,
	...props
}: AvatarWithBadgeProps) {
	const positionClasses = {
		"bottom-right": "bottom-0 right-0 translate-x-1/4 translate-y-1/4",
		"bottom-left": "bottom-0 left-0 -translate-x-1/4 translate-y-1/4",
		"top-right": "right-0 top-0 translate-x-1/4 -translate-y-1/4",
		"top-left": "left-0 top-0 -translate-x-1/4 -translate-y-1/4",
	}

	return (
		<div className={cx("relative inline-flex", className)}>
			<Avatar {...props} />
			{badge && <span className={cx("absolute", positionClasses[badgePosition])}>{badge}</span>}
		</div>
	)
}
AvatarWithBadge.displayName = "AvatarWithBadge"

// ============================================
// Avatar Group
// ============================================
interface AvatarGroupProps extends React.HTMLAttributes<HTMLDivElement> {
	max?: number
	size?: AvatarVariantProps["size"]
	spacing?: "tight" | "normal" | "loose"
	children: React.ReactNode
}

function AvatarGroup({
	max,
	size = "medium",
	spacing = "normal",
	className,
	children,
	...props
}: AvatarGroupProps) {
	const childArray = React.Children.toArray(children)
	const visibleAvatars = max ? childArray.slice(0, max) : childArray
	const remainingCount = max ? Math.max(0, childArray.length - max) : 0

	const spacingClasses = {
		tight: "-space-x-3",
		normal: "-space-x-2",
		loose: "-space-x-1",
	}

	const { root, fallback } = avatarVariants({ size })

	return (
		<div className={cx("flex items-center", spacingClasses[spacing], className)} {...props}>
			{visibleAvatars.map((child, index) => (
				<div
					key={index}
					className="relative rounded-full ring-2 ring-white dark:ring-gray-950"
					style={{ zIndex: visibleAvatars.length - index }}
				>
					{React.isValidElement(child)
						? React.cloneElement(child as React.ReactElement<AvatarProps>, { size })
						: child}
				</div>
			))}
			{remainingCount > 0 && (
				<div
					className={cx(root(), "relative ring-2 ring-white dark:ring-gray-950")}
					style={{ zIndex: 0 }}
				>
					<span className={fallback()}>+{remainingCount}</span>
				</div>
			)}
		</div>
	)
}
AvatarGroup.displayName = "AvatarGroup"

// ============================================
// Stacked Avatars (vertical overlap)
// ============================================
interface StackedAvatarsProps extends React.HTMLAttributes<HTMLDivElement> {
	avatars: Array<{ src?: string; name?: string; alt?: string }>
	max?: number
	size?: AvatarVariantProps["size"]
}

function StackedAvatars({
	avatars,
	max = 5,
	size = "medium",
	className,
	...props
}: StackedAvatarsProps) {
	// Don't pass max to AvatarGroup - we handle slicing here
	// AvatarGroup's max would create duplicate "+N" indicators
	return (
		<AvatarGroup size={size} className={className} {...props}>
			{avatars.slice(0, max).map((avatar, index) => (
				<Avatar key={index} src={avatar.src} name={avatar.name} alt={avatar.alt} size={size} />
			))}
			{avatars.length > max && <Avatar name={`+${avatars.length - max}`} size={size} />}
		</AvatarGroup>
	)
}
StackedAvatars.displayName = "StackedAvatars"

// ============================================
// Avatar with Name
// ============================================
interface AvatarWithNameProps extends AvatarProps {
	title?: string
	subtitle?: string
	namePosition?: "right" | "bottom"
}

function AvatarWithName({
	title,
	subtitle,
	namePosition = "right",
	className,
	...props
}: AvatarWithNameProps) {
	return (
		<div
			className={cx(
				"inline-flex items-center",
				namePosition === "bottom" ? "flex-col text-center" : "gap-3",
				className
			)}
		>
			<Avatar {...props} />
			{(title || subtitle) && (
				<div
					className={cx(
						"flex flex-col",
						namePosition === "bottom" ? "mt-2 items-center" : "items-start"
					)}
				>
					{title && (
						<span className="text-sm font-medium text-gray-900 dark:text-gray-50">{title}</span>
					)}
					{subtitle && <span className="text-xs text-gray-500 dark:text-gray-400">{subtitle}</span>}
				</div>
			)}
		</div>
	)
}
AvatarWithName.displayName = "AvatarWithName"

// ============================================
// Avatar Button (clickable)
// ============================================
interface AvatarButtonProps extends Omit<AvatarProps, "onClick"> {
	onClick?: () => void
	ariaLabel?: string
}

function AvatarButton({ onClick, ariaLabel, className, ...props }: AvatarButtonProps) {
	return (
		<button
			type="button"
			onClick={onClick}
			aria-label={ariaLabel || "Avatar button"}
			className={cx(
				"rounded-full outline-none transition-transform",
				"hover:scale-105",
				"focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-950",
				"active:scale-95",
				className
			)}
		>
			<Avatar {...props} />
		</button>
	)
}
AvatarButton.displayName = "AvatarButton"

export {
	Avatar,
	AvatarButton,
	AvatarGroup,
	avatarVariants,
	AvatarWithBadge,
	AvatarWithName,
	StackedAvatars,
	type AvatarProps,
}
