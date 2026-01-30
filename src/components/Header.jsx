import React from 'react'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import Tooltip from '@mui/material/Tooltip';
import { useNavigate } from 'react-router-dom';


function Header() {
  const navigate=useNavigate()
  const handleHome=()=>{
    navigate('/')
  }
  const about="A resume builder is an online tool that simplifies creating professional resumes using templates, guided prompts, and often AI suggestions to help you input experience, skills, and education quickly"
  return (
    <>
       <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" style={{backgroundColor:'navy'}}>
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
          >
            <img src="https://i.pinimg.com/474x/01/18/e9/0118e9143434c692ebddd0b848e90ce7.jpg" alt="icon" style={{height:'40px'}} />
          </IconButton>
          <Typography onClick={handleHome} variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Resume Builder

          </Typography>
         <Tooltip title={about}>
          <Button color="inherit">About Us</Button>
         </Tooltip>
          

        </Toolbar>
      </AppBar>
    </Box>
    
    </>
  )
}

export default Header