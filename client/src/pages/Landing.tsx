import { CircularProgress } from '@mui/material'
import Header from '../components/Header'
import ListJobs from '../components/ListJobs'
import { useFetchTasks } from '../Hooks/reactQueryCustomHook'

const Landing = () => {
  const { isLoading, isError, error, data } = useFetchTasks('/api/jobs')
  

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <CircularProgress color="success" />
      </div>
    )
  }

  if (isError && error)
    return <p style={{ marginTop: '1rem' }}>{error.message}</p>

  return (
    <>
      <Header />
      <ListJobs data={data} />
    </>
  )
}

export default Landing
