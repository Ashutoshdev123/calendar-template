import { render, screen } from '@testing-library/react'
import Calendar from '../Calendar'


describe('Calendar', () => {
test('renders month and year in header', () => {
render(<Calendar date={new Date(2022, 9, 3)} />) // Oct 3, 2022
expect(screen.getByRole('columnheader', { name: /october 2022/i })).toBeInTheDocument()
})


test('renders weekday headings', () => {
render(<Calendar date={new Date(2022, 9, 3)} />)
expect(screen.getByText('Sun')).toBeInTheDocument()
expect(screen.getByText('Sat')).toBeInTheDocument()
})


test('highlights the provided date cell', () => {
render(<Calendar date={new Date(2020, 2, 23)} />) // 23 March 2020
const selected = screen.getByRole('gridcell', { selected: true })
expect(selected).toHaveTextContent('23')
// or check class
expect(selected.className).toMatch(/selected/)
})


test('grid contains correct number of day cells (weeks * 7)', () => {
render(<Calendar date={new Date(2021, 0, 15)} />) // Jan 2021
// number of gridcells = weeks * 7
const cells = screen.getAllByRole('gridcell')
expect(cells.length % 7).toBe(0)
})
})