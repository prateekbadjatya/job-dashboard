import {
  Box,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
} from '@mui/material'
import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import { LocalizationProvider } from '@mui/x-date-pickers'
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns'
import { useState } from 'react'
import { INDIAN_STATES } from '../utils/constants'
import { isAnyValueAvailable } from '../utils/helpers'
import type { JobFilter } from '../types/jobs'

const FilterJob = ({
  onFilteredApplied,
}: {
  onFilteredApplied: (obj: JobFilter) => void
}) => {
  // 🧠 State for filters
  // ✅ Date filter state
  const [maxExpiryDateFilter, setMaxExpiryDateFilter] = useState<Date | null>(
    null
  )

  const [minExpiryDateFilter, setMinExpiryDateFilter] = useState<Date | null>(
    null
  )

  //Location filter State
  const [selectedLocation, setSelectedLocation] = useState<string>('')

  // Filter By keyword
  const [title, setTitle] = useState<string>('')

  const handleOnClearClick = () => {
    setMaxExpiryDateFilter(null)
    setMinExpiryDateFilter(null)
    setSelectedLocation('')
    setTitle('')
    onFilteredApplied({
      maxExpiryDateFilter: null,
      minExpiryDateFilter: null,
      selectedLocation: '',
      title: '',
    })
  }

  const handleOnApplyClick = () => {
    onFilteredApplied({
      maxExpiryDateFilter,
      minExpiryDateFilter,
      selectedLocation,
      title,
    })
  }

  const isBtnDisabled = isAnyValueAvailable({
    maxExpiryDateFilter,
    minExpiryDateFilter,
    selectedLocation,
    title,
  })

  return (
    <>
      <Box className="mb-4 flex gap-[29px] items-center justify-items-center">
        <LocalizationProvider dateAdapter={AdapterDateFns}>
          <div style={{ width: '224px' }}>
            <DatePicker
              className="date-picker-custom w-[214px]"
              label="Max Date"
              value={maxExpiryDateFilter}
              onChange={(date) => setMaxExpiryDateFilter(date)}
              slotProps={{ textField: { size: 'small', fullWidth: true } }}
            />
          </div>

          <div style={{ width: '224px' }}>
            <DatePicker
              className="date-picker-custom w-[214px]"
              label="Max Date"
              value={minExpiryDateFilter}
              onChange={(date) => setMinExpiryDateFilter(date)}
              slotProps={{ textField: { size: 'small', fullWidth: true } }}
            />
          </div>
        </LocalizationProvider>

        <FormControl
          className="select-country-dropdown"
          style={{ width: '224px' }}
          sx={{ m: 1, minWidth: 120 }}
        >
          <InputLabel id="location-filter-label">Filter by Location</InputLabel>
          <Select
            labelId="location-filter-label"
            id="location-filter"
            value={selectedLocation}
            label="Filter by Location"
            onChange={(e) => setSelectedLocation(e.target.value)}
          >
            <MenuItem value="">
              <em>All Locations</em>
            </MenuItem>
            {INDIAN_STATES.map((state) => (
              <MenuItem key={state} value={state}>
                {state}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <TextField
          value={title}
          placeholder="React"
          onChange={(e) => setTitle(e.target.value)}
          label="Search By Keyword"
          variant="outlined"
        />

        <Button
          variant="contained"
          color="primary"
          disabled={!isBtnDisabled}
          onClick={handleOnApplyClick}
          sx={{ height: '40px' }}
        >
          Apply
        </Button>

        <Button
          variant="contained"
          color="primary"
          disabled={!isBtnDisabled}
          onClick={handleOnClearClick}
          sx={{ height: '40px' }}
        >
          Clear
        </Button>
      </Box>
    </>
  )
}

export default FilterJob
