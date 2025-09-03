import React, { useState, useEffect } from 'react'
import type { ReactNode } from 'react'
import { createTheme, ThemeProvider, CssBaseline, IconButton } from '@mui/material'
import { LightMode, DarkMode } from '@mui/icons-material'

type ThemeMode = 'light' | 'dark'

interface ThemeToggleProps {
  children: ReactNode
}

const getInitialTheme = (): ThemeMode => {
  // Check localStorage first
  const savedTheme = localStorage.getItem('theme') as ThemeMode | null
  if (savedTheme) return savedTheme

  // Fallback to system preference
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  return prefersDark ? 'dark' : 'light'
}

const ThemeToggle: React.FC<ThemeToggleProps> = ({ children }) => {
  const [mode, setMode] = useState<ThemeMode>(getInitialTheme)

  // Sync Tailwind dark class and localStorage whenever mode changes
  useEffect(() => {
    localStorage.setItem('theme', mode)
    document.documentElement.classList.toggle('dark', mode === 'dark')
  }, [mode])

  const toggleTheme = () => {
    setMode((prev) => (prev === 'light' ? 'dark' : 'light'))
  }

  const theme = createTheme({
    palette: {
      mode,
      ...(mode === 'light'
        ? {
            background: { default: '#FFFFFF', paper: '#FFFFFF' },
            text: { primary: '#2C3E50' },
          }
        : {
            background: { default: '#214657', paper: '#214657' },
            text: { primary: '#F5F5F5' },
          }),
    },
  })

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <IconButton
        onClick={toggleTheme}
        color="inherit"
        className="right-[-85rem] mt-6 fixed top-11 bg-white dark:bg-[#214657] text-[#214657] dark:text-[#FFFDD0] shadow-lg rounded-full"
      >
        {mode === 'light' ? <DarkMode /> : <LightMode />}
      </IconButton>
      {children}
    </ThemeProvider>
  )
}

export default ThemeToggle
