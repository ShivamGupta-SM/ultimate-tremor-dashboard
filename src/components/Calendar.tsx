// Tremor Calendar [v1.0.0] - Updated for react-day-picker v9

'use client';

import * as React from 'react';
import {
  RiArrowLeftSLine,
  RiArrowRightSLine,
} from '@remixicon/react';
import {
  DayPicker,
  type DateRange,
} from 'react-day-picker';

import { cx, focusRing } from '@/lib/utils';

export type Matcher = Date | DateRange | ((date: Date) => boolean) | Date[];

type CalendarProps = React.ComponentProps<typeof DayPicker> & {
  enableYearNavigation?: boolean;
};

const Calendar = ({
  mode = 'single',
  weekStartsOn = 1,
  numberOfMonths = 1,
  className,
  classNames,
  ...props
}: CalendarProps) => {
  return (
    <DayPicker
      mode={mode as any}
      weekStartsOn={weekStartsOn}
      numberOfMonths={numberOfMonths}
      showOutsideDays={numberOfMonths === 1}
      className={cx('p-3', className)}
      classNames={{
        months: 'flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0',
        month: 'space-y-4',
        month_caption: 'flex justify-center pt-1 relative items-center',
        caption_label: 'text-sm font-medium text-gray-900 dark:text-gray-50',
        nav: 'space-x-1 flex items-center',
        button_previous: cx(
          'absolute left-1 size-7 bg-transparent p-0 opacity-50 hover:opacity-100',
          'inline-flex items-center justify-center rounded-md text-sm font-medium',
          'border border-gray-300 dark:border-gray-700',
          'hover:bg-gray-100 dark:hover:bg-gray-800',
          'disabled:pointer-events-none disabled:opacity-50',
          focusRing,
        ),
        button_next: cx(
          'absolute right-1 size-7 bg-transparent p-0 opacity-50 hover:opacity-100',
          'inline-flex items-center justify-center rounded-md text-sm font-medium',
          'border border-gray-300 dark:border-gray-700',
          'hover:bg-gray-100 dark:hover:bg-gray-800',
          'disabled:pointer-events-none disabled:opacity-50',
          focusRing,
        ),
        month_grid: 'w-full border-collapse space-y-1',
        weekdays: 'flex',
        weekday: 'text-gray-500 dark:text-gray-400 rounded-md w-9 font-normal text-[0.8rem]',
        week: 'flex w-full mt-2',
        day: 'h-9 w-9 text-center text-sm p-0 relative',
        day_button: cx(
          'size-9 p-0 font-normal',
          'inline-flex items-center justify-center rounded-md text-sm',
          'hover:bg-gray-100 dark:hover:bg-gray-800',
          'aria-selected:opacity-100',
          focusRing,
        ),
        range_end: 'day-range-end',
        selected: cx(
          'bg-blue-500 text-white',
          'hover:bg-blue-600 hover:text-white',
          'focus:bg-blue-500 focus:text-white',
          'dark:bg-blue-600 dark:hover:bg-blue-500',
        ),
        today: 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-50',
        outside: 'text-gray-400 dark:text-gray-600 opacity-50 aria-selected:bg-gray-100/50 aria-selected:text-gray-500',
        disabled: 'text-gray-400 dark:text-gray-600 opacity-50',
        range_middle: 'aria-selected:bg-gray-100 dark:aria-selected:bg-gray-800 aria-selected:text-gray-900 dark:aria-selected:text-gray-50',
        hidden: 'invisible',
        ...classNames,
      }}
      components={{
        Chevron: ({ orientation }) => {
          if (orientation === 'left') {
            return <RiArrowLeftSLine className="size-4" />;
          }
          return <RiArrowRightSLine className="size-4" />;
        },
      }}
      {...props}
    />
  );
};

Calendar.displayName = 'Calendar';

export { Calendar };
