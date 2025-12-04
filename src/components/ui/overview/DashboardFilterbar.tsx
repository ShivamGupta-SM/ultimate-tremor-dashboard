"use client"

import { RiSettings5Line } from "@remixicon/react"
import { eachDayOfInterval, interval, subDays, subYears } from "date-fns"
import React from "react"
import type { DateRange } from "react-day-picker"
import type { PeriodValue } from "@/app/(dashboard)/overview/page"
import { Button } from "@/components/Button"
import { Checkbox } from "@/components/Checkbox"
import { DateRangePicker } from "@/components/DatePicker"
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/Dialog"
import { Label } from "@/components/Label"
import {
	Select,
	SelectContent,
	SelectItemPeriod,
	SelectTrigger,
	SelectValue,
} from "@/components/Select"
import { cx } from "@/lib/utils"
import { ChartCard } from "./DashboardChartCard"

type Period = {
	value: PeriodValue
	label: string
}

const periods: Period[] = [
	{
		value: "previous-period",
		label: "Previous period",
	},
	{
		value: "last-year",
		label: "Last year",
	},
	{
		value: "no-comparison",
		label: "No comparison",
	},
]

export const getPeriod = (
	dateRange: DateRange | undefined,
	value: PeriodValue
): DateRange | undefined => {
	if (!dateRange) return undefined
	const from = dateRange.from
	const to = dateRange.to
	switch (value) {
		case "previous-period": {
			let previousPeriodFrom
			let previousPeriodTo
			if (from && to) {
				const datesInterval = interval(from, to)
				const numberOfDaysBetween = eachDayOfInterval(datesInterval).length
				previousPeriodTo = subDays(from, 1)
				previousPeriodFrom = subDays(previousPeriodTo, numberOfDaysBetween)
			}
			return { from: previousPeriodFrom, to: previousPeriodTo }
		}
		case "last-year": {
			let lastYearFrom
			let lastYearTo
			if (from) {
				lastYearFrom = subYears(from, 1)
			}
			if (to) {
				lastYearTo = subYears(to, 1)
			}
			return { from: lastYearFrom, to: lastYearTo }
		}
		case "no-comparison":
			return undefined
	}
}

type FilterbarProps = {
	maxDate?: Date
	minDate?: Date
	selectedDates: DateRange | undefined
	onDatesChange: (dates: DateRange | undefined) => void
	selectedPeriod: PeriodValue
	onPeriodChange: (period: PeriodValue) => void
	categories: any[]
	setSelectedCategories: any
	selectedCategories: any
}

export function Filterbar({
	maxDate,
	minDate,
	selectedDates,
	onDatesChange,
	selectedPeriod,
	onPeriodChange,
	categories,
	setSelectedCategories,
	selectedCategories,
}: FilterbarProps) {
	const [mounted, setMounted] = React.useState(false)
	const [tempSelectedCategories, setTempSelectedCategories] = React.useState(selectedCategories)

	React.useEffect(() => {
		setMounted(true)
	}, [])

	const handleCategoryChange = (category: string) => {
		setTempSelectedCategories((prev: any) =>
			prev.includes(category) ? prev.filter((item: any) => item !== category) : [...prev, category]
		)
	}

	const handleApply = () => {
		setSelectedCategories(tempSelectedCategories)
	}
	return (
		<div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-2">
			<div className="flex w-full flex-col gap-2 sm:flex-row sm:items-center sm:gap-2">
				<DateRangePicker
					value={selectedDates}
					onChange={onDatesChange}
					className="w-full sm:w-fit"
					toDate={maxDate}
					fromDate={minDate}
					align="start"
				/>
				<span className="hidden text-sm font-medium text-gray-500 sm:block">compared to</span>
				{mounted ? (
					<Select
						defaultValue="no-comparison"
						value={selectedPeriod}
						onValueChange={(value) => {
							onPeriodChange(value as PeriodValue)
						}}
					>
						<SelectTrigger className="w-full sm:w-fit">
							<SelectValue />
						</SelectTrigger>
						<SelectContent>
							{periods.map((period) => (
								<SelectItemPeriod
									key={period.value}
									value={period.value}
									period={getPeriod(selectedDates, period.value)}
								>
									{period.label}
								</SelectItemPeriod>
							))}
						</SelectContent>
					</Select>
				) : (
					<div className="h-9 w-full animate-pulse rounded-md bg-gray-100 sm:w-40 dark:bg-gray-800" />
				)}
			</div>
			<Dialog>
				<DialogTrigger asChild>
					<Button variant="secondary" className="flex w-full gap-2 px-2 py-1 sm:w-fit">
						<RiSettings5Line className="-ml-0.5 size-4 shrink-0" aria-hidden="true" />
						<span>Edit</span>
					</Button>
				</DialogTrigger>
				<DialogContent className="max-h-[90vh] w-[95vw] max-w-5xl overflow-hidden sm:max-h-[85vh]">
					<DialogHeader>
						<DialogTitle>Customise overview charts</DialogTitle>
						<DialogDescription className="sr-only">
							Add or remove the charts for the overview panel.
						</DialogDescription>
					</DialogHeader>
					<div
						className={cx(
							"mt-4 grid max-h-[60vh] grid-cols-1 gap-3 overflow-y-auto sm:mt-8 sm:max-h-[60vh] sm:grid-cols-2 sm:gap-4 xl:grid-cols-3"
						)}
					>
						{categories.map((category) => {
							return (
								<Label
									htmlFor={category.title}
									key={category.title}
									className="relative cursor-pointer rounded-md border border-gray-200 p-4 shadow-sm dark:border-gray-800"
								>
									<Checkbox
										id={category.title}
										className="absolute right-4"
										checked={tempSelectedCategories.includes(category.title)}
										onCheckedChange={() => handleCategoryChange(category.title)}
									/>
									<div className="pointer-events-none">
										<ChartCard
											title={category.title}
											type={category.type}
											selectedDates={selectedDates}
											selectedPeriod={selectedPeriod}
											isThumbnail={true}
										/>
									</div>
								</Label>
							)
						})}
					</div>
					<DialogFooter className="mt-6">
						<DialogClose asChild>
							<Button className="mt-2 w-full sm:mt-0 sm:w-fit" variant="secondary">
								Cancel
							</Button>
						</DialogClose>
						<DialogClose asChild>
							<Button className="w-full sm:w-fit" onClick={handleApply}>
								Apply
							</Button>
						</DialogClose>
					</DialogFooter>
				</DialogContent>
			</Dialog>
		</div>
	)
}
