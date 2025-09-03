export interface Jobs {
  id: number
  title: string
  company: string
  location: string
  expiryDate: string // ISO date string, e.g., "2025-09-30"
  jobType: 'Full-time' | 'Part-time' | 'Contract' | 'Internship'
  experienceRequired: string // e.g., "1-3 years"
  salaryRange: string // e.g., "5-8 LPA"
  skills: string[] // Array of required skills
  postedDate: string // ISO date string
  description: string
  responsibilities: string[] // List of responsibilities
  benefits: string[] // List of perks/benefits
  applyLink: string // URL to apply
  remoteOption: 'Remote' | 'On-site' | 'Hybrid'
  industry: string
}

export interface ErrorType {
  message: string | null
}

export type JobFilter = {
  maxExpiryDateFilter?: Date | string | null
  minExpiryDateFilter?: Date | string | null
  selectedLocation?: string
  title?: string
}

export type UserSignUp = {
  name?: string
  email: string
  password: string
}

export type UserAuthTokenPayload = {
  name?: string
  email?: string
  id?: string
}
