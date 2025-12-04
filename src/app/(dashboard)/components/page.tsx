"use client"

import {
	RiCheckLine,
	RiCloseLine,
	RiDownloadLine,
	RiEditLine,
	RiEyeLine,
	RiGridLine,
	RiHome4Line,
	RiListUnordered,
	RiMailLine,
	RiMoonLine,
	RiSearchLine,
	RiSettings4Line,
	RiSunLine,
	RiUploadCloud2Line,
	RiUserLine,
} from "@remixicon/react"
import React from "react"

import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
	AutoResizeTextarea,
	Avatar,
	AvatarButton,
	AvatarGroup,
	AvatarWithBadge,
	AvatarWithName,
	Badge,
	BadgeDot,
	BadgeGroup,
	Button,
	ButtonGroup,
	Checkbox,
	CheckboxGroup,
	CircularProgress,
	CompactFileUpload,
	CountBadge,
	CreditCardInput,
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
	DotStepper,
	FileUpload,
	FileUploadWithList,
	GradientProgressBar,
	HorizontalRadioGroup,
	HorizontalStepper,
	IconButton,
	IconSwitch,
	InfoTooltip,
	Input,
	InputWithAffix,
	LabeledCheckbox,
	LabeledRadio,
	LabeledSlider,
	LabeledSwitch,
	MarkedSlider,
	NumberInput,
	OTPInput,
	PasswordInput,
	PINInput,
	ProgressBar,
	ProgressBarSteps,
	ProgressBarWithLabel,
	ProgressStepper,
	RadioCard,
	RadioGroup,
	RangeSlider,
	RemovableBadge,
	RichTextarea,
	RichTooltip,
	SearchInput,
	SegmentedControl,
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
	ShortcutTooltip,
	SimpleStepper,
	Slider,
	StackedAvatars,
	Switch,
	SwitchGroup,
	Tabs,
	TabsContent,
	TabsList,
	TabsTrigger,
	Textarea,
	TextareaWithCounter,
	Tooltip,
	VerificationCodeInput,
} from "@/components/enhanced"

// ============================================
// Section Component
// ============================================
function Section({
	title,
	description,
	children,
}: {
	title: string
	description?: string
	children: React.ReactNode
}) {
	return (
		<section className="rounded-lg border border-gray-200 bg-white p-4 sm:p-6 dark:border-gray-800 dark:bg-gray-950">
			<h2 className="text-base font-semibold text-gray-900 sm:text-lg dark:text-gray-50">
				{title}
			</h2>
			{description && (
				<p className="mt-1 text-xs text-gray-500 sm:text-sm dark:text-gray-400">{description}</p>
			)}
			<div className="mt-3 sm:mt-4">{children}</div>
		</section>
	)
}

// ============================================
// Main Page
// ============================================
export default function ComponentsShowcasePage() {
	const [sliderValue, setSliderValue] = React.useState([50])
	const [rangeValue, setRangeValue] = React.useState<[number, number]>([25, 75])
	const [segmentValue, setSegmentValue] = React.useState("grid")
	const [stepperStep, setStepperStep] = React.useState(1)
	const [otpValue, setOtpValue] = React.useState("")
	const [files, setFiles] = React.useState<File[]>([])
	const [numberValue, setNumberValue] = React.useState(5)

	return (
		<div>
			{/* Header */}
			<div className="mb-6 sm:mb-8">
				<h1 className="text-xl font-bold text-gray-900 sm:text-2xl dark:text-gray-50">
					Enhanced Components
				</h1>
				<p className="mt-1 text-sm text-gray-500 sm:mt-2 sm:text-base dark:text-gray-400">
					A showcase of all 19 enhanced Tremor components with AlignUI-inspired improvements
				</p>
			</div>

			{/* Components Grid */}
			<div className="grid gap-6">
				{/* Buttons */}
				<Section title="Button" description="Multiple variants, sizes, and states">
					<div className="flex flex-wrap items-center gap-3">
						<Button variant="primary">Primary</Button>
						<Button variant="secondary">Secondary</Button>
						<Button variant="destructive">Destructive</Button>
						<Button variant="secondary" mode="ghost">
							Ghost
						</Button>
						<Button variant="primary" isLoading>
							Loading
						</Button>
						<Button variant="primary" disabled>
							Disabled
						</Button>
					</div>
					<div className="mt-4 flex flex-wrap items-center gap-3">
						<Button size="small">Small</Button>
						<Button size="medium">Medium</Button>
						<Button size="large">Large</Button>
						<IconButton icon={RiSettings4Line} variant="secondary" aria-label="Settings" />
						<IconButton icon={RiEditLine} variant="secondary" mode="ghost" aria-label="Edit" />
					</div>
					<div className="mt-4">
						<ButtonGroup>
							<Button variant="secondary">Left</Button>
							<Button variant="secondary">Center</Button>
							<Button variant="secondary">Right</Button>
						</ButtonGroup>
					</div>
				</Section>

				{/* Badge */}
				<Section title="Badge" description="Colors, variants, and special types">
					<div className="flex flex-wrap items-center gap-2">
						<Badge color="gray">Gray</Badge>
						<Badge color="blue">Blue</Badge>
						<Badge color="green">Green</Badge>
						<Badge color="red">Red</Badge>
						<Badge color="yellow">Yellow</Badge>
						<Badge color="purple">Purple</Badge>
					</div>
					<div className="mt-4 flex flex-wrap items-center gap-2">
						<Badge variant="filled" color="blue">
							Filled
						</Badge>
						<Badge variant="light" color="blue">
							Light
						</Badge>
						<Badge variant="outline" color="blue">
							Outline
						</Badge>
					</div>
					<div className="mt-4 flex flex-wrap items-center gap-3">
						<Badge color="green">
							<BadgeDot color="green" />
							With Dot
						</Badge>
						<RemovableBadge color="blue" onRemove={() => {}}>
							Removable
						</RemovableBadge>
						<CountBadge count={5} />
						<CountBadge count={150} max={99} />
					</div>
					<div className="mt-4">
						<BadgeGroup gap="sm" maxVisible={3} renderOverflow={(count) => <Badge>+{count}</Badge>}>
							<Badge color="blue">React</Badge>
							<Badge color="green">Vue</Badge>
							<Badge color="purple">Svelte</Badge>
							<Badge color="orange">Angular</Badge>
							<Badge color="cyan">Solid</Badge>
						</BadgeGroup>
					</div>
				</Section>

				{/* Input */}
				<Section title="Input" description="Text inputs with various enhancements">
					<div className="grid gap-4 sm:grid-cols-2">
						<Input placeholder="Basic input" />
						<PasswordInput placeholder="Password input" />
						<SearchInput placeholder="Search..." />
						<InputWithAffix prefix="$" suffix=".00" placeholder="0" />
						<Input placeholder="With error" hasError />
						<Input placeholder="Disabled" disabled />
					</div>
					<div className="mt-4">
						<p className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
							Number Input
						</p>
						<div className="flex items-center gap-4">
							<NumberInput value={numberValue} onChange={setNumberValue} min={0} max={100} />
							<span className="text-sm text-gray-500">Value: {numberValue}</span>
						</div>
					</div>
				</Section>

				{/* Textarea */}
				<Section
					title="Textarea"
					description="Text areas with auto-resize, counter, and rich features"
				>
					<div className="grid gap-4 sm:grid-cols-2">
						<Textarea placeholder="Basic textarea" />
						<TextareaWithCounter maxLength={100} placeholder="With character counter" />
						<AutoResizeTextarea
							placeholder="Auto-resize textarea (type to see it grow)"
							minRows={2}
							maxRows={6}
						/>
						<RichTextarea placeholder="Rich textarea with resize handle" maxLength={200} />
					</div>
				</Section>

				{/* Select */}
				<Section title="Select" description="Dropdown select with loading and empty states">
					<div className="grid gap-4 sm:grid-cols-3">
						<Select>
							<SelectTrigger>
								<SelectValue placeholder="Select option" />
							</SelectTrigger>
							<SelectContent>
								<SelectItem value="1">Option 1</SelectItem>
								<SelectItem value="2">Option 2</SelectItem>
								<SelectItem value="3">Option 3</SelectItem>
							</SelectContent>
						</Select>
						<Select size="small">
							<SelectTrigger>
								<SelectValue placeholder="Small" />
							</SelectTrigger>
							<SelectContent>
								<SelectItem value="1">Option 1</SelectItem>
							</SelectContent>
						</Select>
						<Select size="large">
							<SelectTrigger>
								<SelectValue placeholder="Large" />
							</SelectTrigger>
							<SelectContent>
								<SelectItem value="1">Option 1</SelectItem>
							</SelectContent>
						</Select>
					</div>
				</Section>

				{/* Checkbox */}
				<Section title="Checkbox" description="Animated checkboxes with labels and groups">
					<div className="flex flex-wrap items-start gap-6">
						<Checkbox />
						<Checkbox defaultChecked />
						<Checkbox checked="indeterminate" />
						<Checkbox disabled />
					</div>
					<div className="mt-4 flex flex-wrap gap-6">
						<LabeledCheckbox label="Accept terms" description="You agree to our terms of service" />
						<LabeledCheckbox label="Disabled option" disabled />
					</div>
					<div className="mt-4">
						<CheckboxGroup label="Preferences" orientation="horizontal">
							<LabeledCheckbox label="Email" defaultChecked />
							<LabeledCheckbox label="SMS" />
							<LabeledCheckbox label="Push" defaultChecked />
						</CheckboxGroup>
					</div>
				</Section>

				{/* Switch */}
				<Section title="Switch" description="Toggle switches with labels and groups">
					<div className="flex flex-wrap items-center gap-4">
						<Switch size="small" />
						<Switch size="medium" defaultChecked />
						<Switch size="large" />
						<Switch disabled />
					</div>
					<div className="mt-4 flex flex-wrap items-center gap-4">
						<IconSwitch
							checkedIcon={<RiSunLine className="size-3" />}
							uncheckedIcon={<RiMoonLine className="size-3" />}
							defaultChecked
						/>
						<span className="text-sm text-gray-500">Icon Switch</span>
					</div>
					<div className="mt-4 flex flex-wrap gap-6">
						<LabeledSwitch label="Notifications" description="Receive email notifications" />
						<LabeledSwitch label="Dark mode" labelPosition="left" />
					</div>
					<div className="mt-4">
						<SwitchGroup label="Settings" orientation="horizontal">
							<LabeledSwitch label="Analytics" defaultChecked />
							<LabeledSwitch label="Marketing" />
							<LabeledSwitch label="Updates" defaultChecked />
						</SwitchGroup>
					</div>
				</Section>

				{/* RadioGroup */}
				<Section title="RadioGroup" description="Radio buttons with cards and labels">
					<div className="grid gap-6 sm:grid-cols-2">
						<div>
							<p className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
								Basic Radio
							</p>
							<HorizontalRadioGroup
								defaultValue="option1"
								items={[
									{ value: "option1", label: "Option 1" },
									{ value: "option2", label: "Option 2" },
									{ value: "option3", label: "Option 3" },
								]}
							/>
						</div>
						<div>
							<p className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
								Radio Cards
							</p>
							<RadioGroup defaultValue="card1" className="grid gap-2">
								<RadioCard value="card1" label="Starter" description="5GB Storage" />
								<RadioCard value="card2" label="Pro" description="50GB Storage" />
							</RadioGroup>
						</div>
					</div>
				</Section>

				{/* Slider */}
				<Section title="Slider" description="Sliders with labels, ranges, and marks">
					<div className="grid gap-6">
						<div className="max-w-md">
							<LabeledSlider
								label="Volume"
								value={sliderValue}
								onValueChange={setSliderValue}
								max={100}
							/>
						</div>
						<div className="max-w-md">
							<RangeSlider
								label="Price Range"
								value={rangeValue}
								onValueChange={(v) => setRangeValue(v as [number, number])}
								formatValue={(v) => `$${v}`}
							/>
						</div>
						<div className="max-w-md">
							<MarkedSlider
								label="Rating"
								defaultValue={[3]}
								min={1}
								max={5}
								step={1}
								marks={[
									{ value: 1, label: "1" },
									{ value: 2, label: "2" },
									{ value: 3, label: "3" },
									{ value: 4, label: "4" },
									{ value: 5, label: "5" },
								]}
							/>
						</div>
						<div className="flex flex-wrap gap-4">
							<Slider color="blue" defaultValue={[50]} className="w-32" />
							<Slider color="green" defaultValue={[50]} className="w-32" />
							<Slider color="red" defaultValue={[50]} className="w-32" />
							<Slider color="purple" defaultValue={[50]} className="w-32" />
						</div>
					</div>
				</Section>

				{/* ProgressBar */}
				<Section title="ProgressBar" description="Progress indicators with various styles">
					<div className="grid gap-4">
						<ProgressBar value={60} />
						<ProgressBarWithLabel label="Uploading..." value={45} />
						<ProgressBar value={75} color="green" size="large" />
						<ProgressBar isIndeterminate color="blue" />
						<GradientProgressBar
							value={80}
							gradientFrom="from-purple-500"
							gradientTo="to-pink-500"
						/>
						<ProgressBarSteps
							steps={4}
							currentStep={2}
							labels={["Start", "Details", "Review", "Complete"]}
						/>
					</div>
					<div className="mt-4 flex flex-wrap items-center gap-6">
						<CircularProgress value={25} size="small" />
						<CircularProgress value={50} size="medium" color="green" />
						<CircularProgress value={75} size="large" color="purple" />
					</div>
				</Section>

				{/* Tabs */}
				<Section title="Tabs" description="Tab navigation with animated indicator">
					<div className="grid gap-6">
						<Tabs defaultValue="tab1" variant="line">
							<TabsList>
								<TabsTrigger value="tab1">Overview</TabsTrigger>
								<TabsTrigger value="tab2">Analytics</TabsTrigger>
								<TabsTrigger value="tab3">Reports</TabsTrigger>
								<TabsTrigger value="tab4">Settings</TabsTrigger>
							</TabsList>
							<TabsContent value="tab1" className="mt-4">
								<p className="text-sm text-gray-600 dark:text-gray-400">Overview content here</p>
							</TabsContent>
						</Tabs>
						<Tabs defaultValue="tab1" variant="solid">
							<TabsList>
								<TabsTrigger value="tab1">Day</TabsTrigger>
								<TabsTrigger value="tab2">Week</TabsTrigger>
								<TabsTrigger value="tab3">Month</TabsTrigger>
							</TabsList>
						</Tabs>
					</div>
				</Section>

				{/* Accordion */}
				<Section title="Accordion" description="Expandable sections with variants">
					<div className="grid gap-6 sm:grid-cols-2">
						<Accordion type="single" collapsible variant="bordered">
							<AccordionItem value="item-1">
								<AccordionTrigger>What is this component?</AccordionTrigger>
								<AccordionContent>
									An enhanced accordion with multiple variants and animation support.
								</AccordionContent>
							</AccordionItem>
							<AccordionItem value="item-2">
								<AccordionTrigger>How do I use it?</AccordionTrigger>
								<AccordionContent>
									Import from the enhanced components and use like any other accordion.
								</AccordionContent>
							</AccordionItem>
						</Accordion>
						<Accordion type="single" collapsible variant="card" iconType="chevron">
							<AccordionItem value="item-1">
								<AccordionTrigger>Card variant</AccordionTrigger>
								<AccordionContent>
									This variant has a card-like appearance with hover effects.
								</AccordionContent>
							</AccordionItem>
							<AccordionItem value="item-2">
								<AccordionTrigger>With chevron icon</AccordionTrigger>
								<AccordionContent>Uses a chevron instead of plus/minus icons.</AccordionContent>
							</AccordionItem>
						</Accordion>
					</div>
				</Section>

				{/* Dialog */}
				<Section title="Dialog" description="Modal dialogs with variants">
					<div className="flex flex-wrap gap-3">
						<Dialog>
							<DialogTrigger asChild>
								<Button>Open Dialog</Button>
							</DialogTrigger>
							<DialogContent>
								<DialogHeader>
									<DialogTitle>Dialog Title</DialogTitle>
									<DialogDescription>
										This is a description of the dialog content.
									</DialogDescription>
								</DialogHeader>
								<div className="py-4">
									<p className="text-sm text-gray-600 dark:text-gray-400">
										Dialog body content goes here.
									</p>
								</div>
								<DialogFooter>
									<DialogClose asChild>
										<Button variant="secondary">Cancel</Button>
									</DialogClose>
									<Button>Confirm</Button>
								</DialogFooter>
							</DialogContent>
						</Dialog>
					</div>
				</Section>

				{/* Tooltip */}
				<Section title="Tooltip" description="Tooltips with sizes and variants">
					<div className="flex flex-wrap items-center gap-4">
						<Tooltip content="Simple tooltip">
							<Button variant="secondary">Hover me</Button>
						</Tooltip>
						<Tooltip content="Light variant" variant="light">
							<Button variant="secondary">Light</Button>
						</Tooltip>
						<ShortcutTooltip label="Save" shortcut={["Ctrl", "S"]}>
							<Button variant="secondary">With Shortcut</Button>
						</ShortcutTooltip>
						<RichTooltip title="Rich Tooltip" description="With title and description">
							<Button variant="secondary">Rich</Button>
						</RichTooltip>
						<InfoTooltip content="This is helpful information" />
					</div>
				</Section>

				{/* Avatar */}
				<Section title="Avatar" description="User avatars with groups, status, and variants">
					<div className="flex flex-wrap items-center gap-4">
						<Avatar src="https://i.pravatar.cc/150?img=1" size="small" />
						<Avatar src="https://i.pravatar.cc/150?img=2" size="medium" />
						<Avatar src="https://i.pravatar.cc/150?img=3" size="large" />
						<Avatar name="John Doe" size="medium" />
						<Avatar name="Jane Smith" size="medium" statusColor="online" showStatus />
						<Avatar name="Bob Wilson" size="medium" statusColor="busy" showStatus />
					</div>
					<div className="mt-4 flex flex-wrap items-center gap-6">
						<AvatarGroup max={3}>
							<Avatar src="https://i.pravatar.cc/150?img=1" />
							<Avatar src="https://i.pravatar.cc/150?img=2" />
							<Avatar src="https://i.pravatar.cc/150?img=3" />
							<Avatar src="https://i.pravatar.cc/150?img=4" />
							<Avatar src="https://i.pravatar.cc/150?img=5" />
						</AvatarGroup>
						<AvatarWithName
							src="https://i.pravatar.cc/150?img=6"
							title="Sarah Connor"
							subtitle="Product Manager"
						/>
					</div>
					<div className="mt-4 flex flex-wrap items-center gap-6">
						<AvatarButton
							src="https://i.pravatar.cc/150?img=7"
							onClick={() => console.log("Avatar clicked")}
							ariaLabel="User profile"
						/>
						<AvatarWithBadge
							src="https://i.pravatar.cc/150?img=8"
							badge={<CountBadge count={3} />}
						/>
						<StackedAvatars
							avatars={[
								{ src: "https://i.pravatar.cc/150?img=10" },
								{ src: "https://i.pravatar.cc/150?img=11" },
								{ src: "https://i.pravatar.cc/150?img=12" },
								{ src: "https://i.pravatar.cc/150?img=13" },
								{ src: "https://i.pravatar.cc/150?img=14" },
								{ src: "https://i.pravatar.cc/150?img=15" },
							]}
							max={4}
							size="small"
						/>
					</div>
				</Section>

				{/* Stepper */}
				<Section title="Stepper" description="Step indicators for multi-step flows">
					<div className="grid gap-6">
						<div className="overflow-x-auto">
							<HorizontalStepper
								currentStep={stepperStep}
								steps={[
									{ label: "Account" },
									{ label: "Profile" },
									{ label: "Review" },
									{ label: "Complete" },
								]}
							/>
						</div>
						<div className="flex items-center gap-4">
							<Button
								variant="secondary"
								size="small"
								onClick={() => setStepperStep(Math.max(0, stepperStep - 1))}
							>
								Previous
							</Button>
							<Button size="small" onClick={() => setStepperStep(Math.min(3, stepperStep + 1))}>
								Next
							</Button>
						</div>
						<div className="flex flex-wrap items-center gap-6">
							<DotStepper steps={5} currentStep={2} />
							<SimpleStepper totalSteps={4} currentStep={1} />
						</div>
						<div className="overflow-x-auto">
							<ProgressStepper steps={["Start", "In Progress", "Review", "Done"]} currentStep={2} />
						</div>
					</div>
				</Section>

				{/* SegmentedControl */}
				<Section title="SegmentedControl" description="iOS-style segmented controls">
					<div className="flex flex-wrap items-center gap-6">
						<SegmentedControl
							value={segmentValue}
							onChange={setSegmentValue}
							options={[
								{ value: "grid", label: "Grid", icon: <RiGridLine className="size-4" /> },
								{ value: "list", label: "List", icon: <RiListUnordered className="size-4" /> },
							]}
						/>
						<SegmentedControl
							options={[
								{ value: "day", label: "Day" },
								{ value: "week", label: "Week" },
								{ value: "month", label: "Month" },
								{ value: "year", label: "Year" },
							]}
							defaultValue="week"
						/>
					</div>
				</Section>

				{/* DigitInput */}
				<Section
					title="DigitInput"
					description="OTP, PIN, credit card, and verification code inputs"
				>
					<div className="grid gap-6">
						<div>
							<p className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
								OTP Input (6 digits)
							</p>
							<OTPInput
								value={otpValue}
								onChange={setOtpValue}
								onComplete={(code) => console.log("OTP:", code)}
								size="small"
							/>
						</div>
						<div>
							<p className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
								PIN Input (masked)
							</p>
							<PINInput size="small" />
						</div>
						<div className="overflow-x-auto">
							<p className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
								Credit Card Input
							</p>
							<CreditCardInput onComplete={(code) => console.log("Card:", code)} />
						</div>
						<div>
							<VerificationCodeInput
								label="Enter verification code"
								description="We sent a 6-digit code to your email"
								length={6}
								size="small"
								onResend={() => console.log("Resend code")}
							/>
						</div>
					</div>
				</Section>

				{/* FileUpload */}
				<Section title="FileUpload" description="File upload with drag and drop, variants">
					<div className="grid gap-6 lg:grid-cols-2">
						<div>
							<p className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
								Standard Upload
							</p>
							<FileUpload
								accept="image/*,.pdf"
								multiple
								maxSize={5 * 1024 * 1024}
								onFilesChange={setFiles}
								onError={(error) => console.error(error)}
							/>
							{files.length > 0 && (
								<div className="mt-2">
									<p className="text-sm text-gray-600 dark:text-gray-400">
										{files.length} file(s) selected
									</p>
								</div>
							)}
						</div>
						<div>
							<p className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
								With File List
							</p>
							<FileUploadWithList accept="image/*" multiple showPreview size="small" />
						</div>
					</div>
					<div className="mt-4">
						<p className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
							Compact Upload
						</p>
						<CompactFileUpload buttonText="Upload Document" accept=".pdf,.doc,.docx" />
					</div>
				</Section>
			</div>
		</div>
	)
}
