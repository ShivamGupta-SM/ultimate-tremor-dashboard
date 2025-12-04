// Tremor Enhanced FileUpload [v1.0.0]
// New component: dropzone, file list, progress, preview

"use client"

import { RiCloseLine, RiFileTextLine, RiImageLine, RiUploadCloud2Line } from "@remixicon/react"
import React from "react"
import { tv, type VariantProps } from "tailwind-variants"

import { cx } from "@/lib/utils"

const fileUploadVariants = tv({
	slots: {
		root: [
			"relative flex flex-col items-center justify-center rounded-lg border-2 border-dashed transition-colors",
			"border-gray-300 dark:border-gray-700",
			"bg-gray-50 dark:bg-gray-900",
			"hover:border-gray-400 dark:hover:border-gray-600",
		],
		icon: "text-gray-400 dark:text-gray-500",
		title: "font-medium text-gray-900 dark:text-gray-50",
		description: "text-gray-500 dark:text-gray-400",
		button: [
			"inline-flex items-center justify-center rounded-md font-medium transition-colors",
			"bg-blue-500 text-white hover:bg-blue-600",
			"focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2",
		],
	},
	variants: {
		size: {
			small: {
				root: "gap-2 p-4",
				icon: "size-8",
				title: "text-sm",
				description: "text-xs",
				button: "h-8 px-3 text-xs",
			},
			medium: {
				root: "gap-3 p-6",
				icon: "size-10",
				title: "text-sm",
				description: "text-sm",
				button: "h-9 px-4 text-sm",
			},
			large: {
				root: "gap-4 p-8",
				icon: "size-12",
				title: "text-base",
				description: "text-sm",
				button: "h-10 px-5 text-sm",
			},
		},
		isDragActive: {
			true: {
				root: "border-blue-500 bg-blue-50 dark:bg-blue-950/20",
			},
		},
		disabled: {
			true: {
				root: "pointer-events-none opacity-50",
			},
		},
	},
	defaultVariants: {
		size: "medium",
	},
})

type FileUploadVariantProps = VariantProps<typeof fileUploadVariants>

// ============================================
// Types
// ============================================
interface UploadedFile {
	id: string
	file: File
	progress?: number
	error?: string
	preview?: string
}

// ============================================
// FileUpload (Dropzone)
// ============================================
interface FileUploadProps
	extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "onError">,
		FileUploadVariantProps {
	accept?: string
	multiple?: boolean
	maxSize?: number // in bytes
	maxFiles?: number
	onFilesChange?: (files: File[]) => void
	onError?: (error: string) => void
	disabled?: boolean
}

function FileUpload({
	accept,
	multiple = false,
	maxSize,
	maxFiles,
	onFilesChange,
	onError,
	size = "medium",
	disabled = false,
	className,
	...props
}: FileUploadProps) {
	const [isDragActive, setIsDragActive] = React.useState(false)
	const inputRef = React.useRef<HTMLInputElement>(null)

	const { root, icon, title, description, button } = fileUploadVariants({
		size,
		isDragActive,
		disabled,
	})

	const handleDragEnter = (e: React.DragEvent) => {
		e.preventDefault()
		e.stopPropagation()
		if (!disabled) setIsDragActive(true)
	}

	const handleDragLeave = (e: React.DragEvent) => {
		e.preventDefault()
		e.stopPropagation()
		setIsDragActive(false)
	}

	const handleDragOver = (e: React.DragEvent) => {
		e.preventDefault()
		e.stopPropagation()
	}

	const validateFiles = (files: File[]): File[] => {
		const validFiles: File[] = []

		for (const file of files) {
			if (maxSize && file.size > maxSize) {
				onError?.(`File "${file.name}" is too large. Max size is ${formatFileSize(maxSize)}`)
				continue
			}
			validFiles.push(file)
		}

		if (maxFiles && validFiles.length > maxFiles) {
			onError?.(`Maximum ${maxFiles} files allowed`)
			return validFiles.slice(0, maxFiles)
		}

		return validFiles
	}

	const handleDrop = (e: React.DragEvent) => {
		e.preventDefault()
		e.stopPropagation()
		setIsDragActive(false)

		if (disabled) return

		const files = Array.from(e.dataTransfer.files)
		const validFiles = validateFiles(files)
		if (validFiles.length > 0) {
			onFilesChange?.(validFiles)
		}
	}

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const files = Array.from(e.target.files || [])
		const validFiles = validateFiles(files)
		if (validFiles.length > 0) {
			onFilesChange?.(validFiles)
		}
		// Reset input
		e.target.value = ""
	}

	const handleClick = () => {
		inputRef.current?.click()
	}

	return (
		<div
			className={root({ class: className })}
			onDragEnter={handleDragEnter}
			onDragLeave={handleDragLeave}
			onDragOver={handleDragOver}
			onDrop={handleDrop}
			{...props}
		>
			<input
				ref={inputRef}
				type="file"
				accept={accept}
				multiple={multiple}
				onChange={handleChange}
				className="sr-only"
				disabled={disabled}
			/>
			<RiUploadCloud2Line className={icon()} />
			<div className="text-center">
				<p className={title()}>
					<span className="text-blue-500">Click to upload</span> or drag and drop
				</p>
				<p className={description()}>
					{accept ? accept.split(",").join(", ") : "Any file type"}
					{maxSize && ` (max ${formatFileSize(maxSize)})`}
				</p>
			</div>
			<button type="button" onClick={handleClick} className={button()} disabled={disabled}>
				Browse Files
			</button>
		</div>
	)
}
FileUpload.displayName = "FileUpload"

// ============================================
// File Item (for file list)
// ============================================
interface FileItemProps {
	file: File
	progress?: number
	error?: string
	onRemove?: () => void
	showPreview?: boolean
}

function FileItem({ file, progress, error, onRemove, showPreview = false }: FileItemProps) {
	const [preview, setPreview] = React.useState<string | null>(null)

	React.useEffect(() => {
		if (showPreview && file.type.startsWith("image/")) {
			const url = URL.createObjectURL(file)
			setPreview(url)
			return () => URL.revokeObjectURL(url)
		}
	}, [file, showPreview])

	const isImage = file.type.startsWith("image/")
	const Icon = isImage ? RiImageLine : RiFileTextLine

	return (
		<div
			className={cx(
				"flex items-center gap-3 rounded-lg border p-3",
				error
					? "border-red-200 bg-red-50 dark:border-red-900 dark:bg-red-950/20"
					: "border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-950"
			)}
		>
			{/* Preview or Icon */}
			{showPreview && preview ? (
				<img src={preview} alt={file.name} className="size-10 rounded object-cover" />
			) : (
				<div className="flex size-10 items-center justify-center rounded bg-gray-100 dark:bg-gray-800">
					<Icon className="size-5 text-gray-500 dark:text-gray-400" />
				</div>
			)}

			{/* File info */}
			<div className="min-w-0 flex-1">
				<p className="truncate text-sm font-medium text-gray-900 dark:text-gray-50">{file.name}</p>
				<p className="text-xs text-gray-500 dark:text-gray-400">{formatFileSize(file.size)}</p>
				{/* Progress bar */}
				{progress !== undefined && progress < 100 && (
					<div className="mt-1 h-1 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-gray-800">
						<div
							className="h-full rounded-full bg-blue-500 transition-all"
							style={{ width: `${progress}%` }}
						/>
					</div>
				)}
				{/* Error message */}
				{error && <p className="mt-1 text-xs text-red-600 dark:text-red-400">{error}</p>}
			</div>

			{/* Remove button */}
			{onRemove && (
				<button
					type="button"
					onClick={onRemove}
					className="rounded-full p-1 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800 dark:hover:text-gray-300"
					aria-label="Remove file"
				>
					<RiCloseLine className="size-4" />
				</button>
			)}
		</div>
	)
}
FileItem.displayName = "FileItem"

// ============================================
// File List
// ============================================
interface FileListProps {
	files: File[]
	onRemove?: (index: number) => void
	showPreview?: boolean
	className?: string
}

function FileList({ files, onRemove, showPreview = false, className }: FileListProps) {
	if (files.length === 0) return null

	return (
		<div className={cx("flex flex-col gap-2", className)}>
			{files.map((file, index) => (
				<FileItem
					key={`${file.name}-${index}`}
					file={file}
					onRemove={onRemove ? () => onRemove(index) : undefined}
					showPreview={showPreview}
				/>
			))}
		</div>
	)
}
FileList.displayName = "FileList"

// ============================================
// Complete FileUpload with List
// ============================================
interface FileUploadWithListProps extends FileUploadProps {
	showPreview?: boolean
}

function FileUploadWithList({
	showPreview = false,
	onFilesChange,
	multiple = false,
	...props
}: FileUploadWithListProps) {
	const [files, setFiles] = React.useState<File[]>([])

	const handleFilesChange = (newFiles: File[]) => {
		const updatedFiles = multiple ? [...files, ...newFiles] : newFiles
		setFiles(updatedFiles)
		onFilesChange?.(updatedFiles)
	}

	const handleRemove = (index: number) => {
		const updatedFiles = files.filter((_, i) => i !== index)
		setFiles(updatedFiles)
		onFilesChange?.(updatedFiles)
	}

	return (
		<div className="flex flex-col gap-4">
			<FileUpload onFilesChange={handleFilesChange} multiple={multiple} {...props} />
			<FileList files={files} onRemove={handleRemove} showPreview={showPreview} />
		</div>
	)
}
FileUploadWithList.displayName = "FileUploadWithList"

// ============================================
// Compact FileUpload (button style)
// ============================================
interface CompactFileUploadProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
	accept?: string
	multiple?: boolean
	onFilesChange?: (files: File[]) => void
	disabled?: boolean
	buttonText?: string
}

function CompactFileUpload({
	accept,
	multiple = false,
	onFilesChange,
	disabled = false,
	buttonText = "Upload File",
	className,
	...props
}: CompactFileUploadProps) {
	const inputRef = React.useRef<HTMLInputElement>(null)

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const files = Array.from(e.target.files || [])
		if (files.length > 0) {
			onFilesChange?.(files)
		}
		e.target.value = ""
	}

	return (
		<div className={cx("inline-flex", className)} {...props}>
			<input
				ref={inputRef}
				type="file"
				accept={accept}
				multiple={multiple}
				onChange={handleChange}
				className="sr-only"
				disabled={disabled}
			/>
			<button
				type="button"
				onClick={() => inputRef.current?.click()}
				disabled={disabled}
				className={cx(
					"inline-flex items-center gap-2 rounded-md border px-4 py-2 text-sm font-medium transition-colors",
					"border-gray-300 bg-white text-gray-700",
					"hover:bg-gray-50",
					"dark:border-gray-700 dark:bg-gray-950 dark:text-gray-300 dark:hover:bg-gray-900",
					"focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
					"disabled:pointer-events-none disabled:opacity-50"
				)}
			>
				<RiUploadCloud2Line className="size-4" />
				{buttonText}
			</button>
		</div>
	)
}
CompactFileUpload.displayName = "CompactFileUpload"

// ============================================
// Helper function
// ============================================
function formatFileSize(bytes: number): string {
	if (bytes === 0) return "0 B"
	const k = 1024
	const sizes = ["B", "KB", "MB", "GB"]
	const i = Math.floor(Math.log(bytes) / Math.log(k))
	return `${parseFloat((bytes / k ** i).toFixed(1))} ${sizes[i]}`
}

export {
	CompactFileUpload,
	FileItem,
	FileList,
	FileUpload,
	fileUploadVariants,
	FileUploadWithList,
	formatFileSize,
	type FileUploadProps,
	type UploadedFile,
}
