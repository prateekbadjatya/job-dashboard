import type { JobFilter, Jobs } from '../types/jobs'

export function isAnyValueAvailable(obj: { [key: string]: unknown }) {
  // Use Object.values() to get an array of the object's values.
  // Then use the .some() method to check if at least one value satisfies the condition.
  return Object.values(obj).some(
    (value) => value !== null && value !== undefined && value !== ''
  )
}

export function filterJobs(jobs: Jobs[], filterObj: JobFilter): Jobs[] {
  // ✅ Early return: if all filter values are empty
  const hasActiveFilters = Object.values(filterObj).some(
    (val) =>
      val !== null &&
      val !== undefined &&
      (typeof val === 'string' ? val.trim() !== '' : true)
  )

  if (!hasActiveFilters) {
    return jobs
  }

  return jobs.filter((job) => {
    // ✅ Min expiry date
    if (filterObj.minExpiryDateFilter) {
      const jobDate = new Date(job.expiryDate)
      const minDate = new Date(filterObj.minExpiryDateFilter)
      if (jobDate < minDate) return false
    }

    // ✅ Max expiry date
    if (filterObj.maxExpiryDateFilter) {
      const jobDate = new Date(job.expiryDate)
      const maxDate = new Date(filterObj.maxExpiryDateFilter)
      if (jobDate > maxDate) return false
    }

    // ✅ Location match
    if (
      filterObj.selectedLocation &&
      job.location.toLowerCase() !== filterObj.selectedLocation.toLowerCase()
    ) {
      return false
    }

    // ✅ Title keyword match (case-insensitive, partial)
    if (
      filterObj.title &&
      !job.title.toLowerCase().includes(filterObj.title.toLowerCase())
    ) {
      return false
    }

    return true
  })
}
