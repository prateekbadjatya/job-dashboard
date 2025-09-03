import { Button, Dialog } from '@mui/material'
import type { Jobs } from '../types/jobs'

export const JobDetailsDialog = ({
  handleClose,
  selectedJob,
  open,
}: {
  handleClose: () => void
  selectedJob: Jobs
  open: boolean
}) => (
  <Dialog open={open} onClose={handleClose} maxWidth="lg" fullWidth>
    {selectedJob && (
      <div className="p-6 space-y-4">
        {/* Header */}
        <div className="flex justify-between items-center border-b pb-2">
          <h2 className="text-2xl font-bold">{selectedJob.title}</h2>
          <Button variant="outlined" onClick={handleClose}>
            Close
          </Button>
        </div>

        {/* Basic Info */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <span className="font-semibold">Company:</span>{' '}
            {selectedJob.company}
          </div>
          <div>
            <span className="font-semibold">Location:</span>{' '}
            {selectedJob.location}
          </div>
          <div>
            <span className="font-semibold">Job Type:</span>{' '}
            {selectedJob.jobType}
          </div>
          <div>
            <span className="font-semibold">Remote Option:</span>{' '}
            {selectedJob.remoteOption}
          </div>
          <div>
            <span className="font-semibold">Experience Required:</span>{' '}
            {selectedJob.experienceRequired}
          </div>
          <div>
            <span className="font-semibold">Salary Range:</span>{' '}
            {selectedJob.salaryRange}
          </div>
          <div>
            <span className="font-semibold">Industry:</span>{' '}
            {selectedJob.industry}
          </div>
          <div>
            <span className="font-semibold">Posted Date:</span>{' '}
            {selectedJob.postedDate}
          </div>
          <div>
            <span className="font-semibold">Expiry Date:</span>{' '}
            {selectedJob.expiryDate}
          </div>
        </div>

        {/* Skills */}
        <div>
          <span className="font-semibold">Skills:</span>
          <div className="flex flex-wrap gap-2 mt-1">
            {selectedJob.skills.map((skill: string, idx: number) => (
              <span
                key={idx}
                className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Description */}
        <div>
          <span className="font-semibold">Description:</span>
          <p className="mt-1">{selectedJob.description}</p>
        </div>

        {/* Responsibilities */}
        <div>
          <span className="font-semibold">Responsibilities:</span>
          <ul className="list-disc list-inside mt-1">
            {selectedJob.responsibilities.map((item: string, idx: number) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>

        {/* Benefits */}
        <div>
          <span className="font-semibold">Benefits:</span>
          <ul className="list-disc list-inside mt-1">
            {selectedJob.benefits.map((item: string, idx: number) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>

        {/* Apply Button */}
        <div className="mt-4">
          <a
            href={selectedJob.applyLink}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
          >
            Apply Now
          </a>
        </div>
      </div>
    )}
  </Dialog>
)
