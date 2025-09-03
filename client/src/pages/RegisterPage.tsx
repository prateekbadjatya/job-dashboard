import React, { useState } from 'react'
import { Box, TextField, Button, Typography } from '@mui/material'
import logo from '../assets/images/logo.svg'
import { Link } from 'react-router-dom'
import { useUserRegistration } from '../Hooks/reactQueryCustomHook'

const AuthRegistrationForm: React.FC = () => {

  const {userRegistration} =  useUserRegistration('/api/auth/register')
  // State to store form data
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  })

  // Handle input change
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }))
  }

  // Check if all fields are filled
  const isFormValid =
    formData.name.trim() !== '' &&
    formData.email.trim() !== '' &&
    formData.password.trim() !== ''

  // Handle submit
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    userRegistration(formData)
  }

  return (
    <div className="flex items-center justify-center ">
      <Box
        className="flex flex-col items-center p-8 gap-7 rounded-2xl  border-2 border-olive-600"
        component="form"
        onSubmit={handleSubmit}
      >
        {/* Logo placeholder */}

        <img src={logo} alt="jobster logo" className="logo" />

        <Typography variant="body2">Register</Typography>

        <TextField
          label="Name"
          variant="outlined"
          fullWidth
          className="mb-4"
          name="name"
          value={formData.name}
          onChange={handleInputChange}
        />

        <TextField
          label="Email"
          type="email"
          variant="outlined"
          fullWidth
          className="mb-4"
          name="email"
          value={formData.email}
          onChange={handleInputChange}
        />

        <TextField
          label="Password"
          type="password"
          variant="outlined"
          fullWidth
          className="mb-6"
          name="password"
          value={formData.password}
          onChange={handleInputChange}
        />

        <Button
          variant="outlined"
          fullWidth
          className="mb-4 rounded-xl py-2"
          type="submit"
          disabled={!isFormValid}
        >
          Submit
        </Button>

        <Typography variant="body2">
          Already member ?{' '}
          <Link to="/auth/login" className="ml-1 text-blue-200">
            Login
          </Link>
        </Typography>
      </Box>
    </div>
  )
}

export default AuthRegistrationForm
