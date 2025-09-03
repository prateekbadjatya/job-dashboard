import { useMemo } from 'react'
import { Button } from '@mui/material'
import { type GridColDef, type GridRenderCellParams } from '@mui/x-data-grid'
import type { Jobs } from '../types/jobs'
import { useLocation } from 'react-router-dom'

// Define the columns for the DataGrid
export const useJobListColumns = ({
  handleOpen,
}: {
  handleOpen: (id: Jobs) => void
}) => {
    const {pathname} = useLocation()

  const columns: GridColDef[] = useMemo(
    () => [
      {
        field: 'title',
        headerName: 'Title',
        flex: 1,
        minWidth: 180,
        renderCell: (params: GridRenderCellParams) => (
          <Button variant="text" onClick={() => handleOpen(params.row)}>
            {params.value}
          </Button>
        ),
      },
      {
        field: 'company',
        headerName: 'Company',
        flex: 1,
        minWidth: 130,
      },
      {
        field: 'location',
        headerName: 'Location',
        flex: 1,
        minWidth: 120,
      },
      {
        field: 'expiryDate',
        headerName: 'Expiry Date',
        flex: 1,
        minWidth: 140,
      },
      {
                field: 'apply',
        headerName: '',
        width: 120,
        sortable: false,
        filterable: false,
        hide: pathname === '/',
        renderCell: (params) => (
          <Button
            size="small"
            variant="outlined"
            aria-label={`Apply to ${params.row.title}`}
            onClick={() => alert(`Apply to ${params.row.title}`)}
          >
            Apply
          </Button>
        ),
      },
    ],
    []
  )

  console.log('col', columns)
  const updatedCol = columns.filter(col => {
    if(col.field === 'apply' && pathname === '/') {
      return false
    }
    return true
  })
  return {
    columns: updatedCol,
  }
}
