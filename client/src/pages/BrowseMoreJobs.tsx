import React, { useState } from 'react'
import AppDrawer from '../components/Drawer'
import { useFetchTasks } from '../Hooks/reactQueryCustomHook'
import { CircularProgress } from '@mui/material'
import ListJobs from '../components/ListJobs'

const BrowseMoreJobs = () => {
  const { data, isLoading, isError, error } = useFetchTasks('/api/jobs')

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <CircularProgress color="success" />
      </div>
    )
  }

  if (isError && error) {
    return <p style={{ marginTop: '1rem' }}>{error.message}</p>
  }
  return <div className='ml-[-12rem]'>
    <ListJobs data={data} />
  </div>
}

export default BrowseMoreJobs
