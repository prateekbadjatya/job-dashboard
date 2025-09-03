// src/mocks/handlers.ts
import { http, HttpResponse } from 'msw'
import jobListing from './jobsMock/joblisting.json'
export const handlers = [
  http.get('/api/jobs', () => {
    return HttpResponse.json(jobListing)
  }),
]
