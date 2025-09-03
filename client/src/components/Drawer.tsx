import React from 'react'
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
} from '@mui/material'
import { useNavigate } from 'react-router-dom'

const drawerWidth = 240

const PermanentDrawer: React.FC = () => {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('role')
    navigate('/auth/login')
  }

  return (
    <Drawer
      variant="permanent" // always open
      anchor="left"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: drawerWidth,
          boxSizing: 'border-box',
          paddingTop: '1rem',
        },
      }}
    >
      <List className="flex flex-col gap-2">
        <ListItem disablePadding>
          <ListItemButton
            onClick={() => navigate('/applicant/dashboard')}
          >
            <ListItemText primary="Jobs Applied" />
          </ListItemButton>
        </ListItem>

        <ListItem disablePadding>
          <ListItemButton onClick={() => navigate('/applicant/browse-jobs')}>
            <ListItemText primary="Browse More Jobs" />
          </ListItemButton>
        </ListItem>

        <ListItem disablePadding>
          <ListItemButton onClick={() => navigate('/applicant/profile')}>
            <ListItemText primary="Profile" />
          </ListItemButton>
        </ListItem>

        <ListItem disablePadding>
          <ListItemButton onClick={handleLogout}>
            <ListItemText primary="Logout" className="text-red-500" />
          </ListItemButton>
        </ListItem>
      </List>
    </Drawer>
  )
}

export default PermanentDrawer
