import { Box } from '@mui/material'
import { DataGrid, type GridPaginationModel } from '@mui/x-data-grid'
import type { JobFilter, Jobs } from '../types/jobs'
import { useJobListColumns } from '../Hooks/usejobListColumns'
import FilterJob from './FilterJob'
import { useCallback, useState } from 'react'
import { filterJobs } from '../utils/helpers'
import { JobDetailsDialog } from './JobDetailsDialog'


const ListJobs = ({ data }: { data: Jobs[] }) => {
  const [selectedJob, setSelectedJob] = useState<any>(null)
  const [open, setOpen] = useState(false)


  const [paginationModel, setPaginationModel] = useState<GridPaginationModel>({
    page: 0,
    pageSize: 5,
  })

  const handleOpen = (job: Jobs) => {
    console.log('job', job)
    setSelectedJob(job)
    setOpen(true)
  }

  const handleClose = () => {
    setOpen(false)
    setSelectedJob(null)
  }

  const { columns } = useJobListColumns({ handleOpen })

  const [rowData, setRowData] = useState(data)

  const onFilteredApplied = useCallback((obj: JobFilter) => {
    setRowData(() => filterJobs(data, obj))
  }, [])

  return (
    <Box className="max-w-6xl mt-5 h-full mx-auto p-4 w-full">
      <FilterJob onFilteredApplied={onFilteredApplied} />
      <DataGrid
        disableColumnMenu
        pagination
        autoHeight
        rows={Array.isArray(rowData) ? rowData : []}
        getRowId={(row) => row.id}
        columns={columns}
        sx={{ borderRadius: 3 }}
        // columnVisibilityModel={{ field:false }}
        rowCount={data.length || 0}
        paginationModel={paginationModel}
        onPaginationModelChange={setPaginationModel}
        pageSizeOptions={[5, 10, 20]} // new prop for page size options
      />
      <JobDetailsDialog
        handleClose={handleClose}
        selectedJob={selectedJob}
        open={open}
      />
    </Box>
  )
}

export default ListJobs
