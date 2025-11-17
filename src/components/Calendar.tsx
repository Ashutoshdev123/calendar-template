import React from 'react'
import styles from './Calendar.module.css'
import clsx from 'clsx'


export type CalendarProps = {
/** currently selected date (controlled input) */
date: Date
/** called when user selects a date */
onChange?: (d: Date) => void
/** locale for month and weekday formatting — defaults to browser locale */
locale?: string
}


const DEFAULT_WEEK_DAYS = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat']


function getDaysInMonth(year: number, month: number) {
return new Date(year, month + 1, 0).getDate()
}


function buildMonthGrid(year: number, month: number) {
const firstOfMonth = new Date(year, month, 1)
const firstWeekday = firstOfMonth.getDay()
const daysInMonth = getDaysInMonth(year, month)


const weeks: (number | null)[][] = []
let currentWeek: (number | null)[] = []


for (let i = 0; i < firstWeekday; i++) currentWeek.push(null)


for (let day = 1; day <= daysInMonth; day++) {
currentWeek.push(day)
if (currentWeek.length === 7) {
weeks.push(currentWeek)
currentWeek = []
}
}


if (currentWeek.length > 0) {
while (currentWeek.length < 7) currentWeek.push(null)
weeks.push(currentWeek)
}


return weeks
}


export const Calendar: React.FC<CalendarProps> = ({ date, onChange, locale }) => {
// displayMonth is the month/year currently shown in the calendar grid
// initialize from `date` prop so caller can control which month shows
const [displayMonthDate, setDisplayMonthDate] = React.useState(() => new Date(date.getFullYear(), date.getMonth(), 1))

const displayYear = displayMonthDate.getFullYear()
const displayMonth = displayMonthDate.getMonth()
const selectedDay = date.getDate()

const weeks = React.useMemo(() => buildMonthGrid(displayYear, displayMonth), [displayYear, displayMonth])

const monthName = displayMonthDate.toLocaleString(locale ?? undefined, { month: 'long' })

return (
  <div className={styles.calendar} role="table" aria-label={`Calendar for ${monthName} ${displayYear}`}>
	<div className={styles.header} role="row">
	  <button
		type="button"
		onClick={() => setDisplayMonthDate(new Date(displayYear, displayMonth - 1, 1))}
	  >
		‹
	  </button>
	  <div className={styles.monthYear} role="columnheader">{monthName} {displayYear}</div>
	  <button
		type="button"
		onClick={() => setDisplayMonthDate(new Date(displayYear, displayMonth + 1, 1))}
	  >
		›
	  </button>
	</div>

	<div className={styles.weekdays} role="row">
	  {DEFAULT_WEEK_DAYS.map(d => (
		<div key={d} className={styles.weekday} role="columnheader">{d}</div>
	  ))}
	</div>

	<div className={styles.weeks}>
	  {weeks.map((week, wi) => (
		<div className={styles.week} role="row" key={wi}>
		  {week.map((d, i) => {
			const isSelected =
			  d !== null &&
			  d === selectedDay &&
			  displayMonth === date.getMonth() &&
			  displayYear === date.getFullYear()

			const cellClass = clsx(styles.cell, {
			  [styles.empty]: d === null,
			  [styles.selected]: isSelected,
			})

			return (
			  <div
				key={i}
				className={cellClass}
				role="gridcell"
				aria-selected={isSelected}
				onClick={() => {
				  if (d !== null) onChange?.(new Date(displayYear, displayMonth, d))
				}}
			  >
				{d ?? ''}
			  </div>
			)
		  })}
		</div>
	  ))}
	</div>
  </div>
)
}

export default Calendar