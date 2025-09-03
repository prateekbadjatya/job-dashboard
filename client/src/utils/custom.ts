import axios from 'axios'

const instance = axios.create({
  baseURL: 'http://localhost:5000',
  withCredentials: true, // send cookies automatically
  headers: {
    'Content-Type': 'application/json',
  },

})

export default instance
