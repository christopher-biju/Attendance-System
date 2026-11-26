import { AppBar, Box, Button, IconButton, Toolbar, Tooltip, Typography } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'

function Header() {
    const title = "Say goodbye to paper roll calls. Record student attendance in seconds, keep parents and administrators updated, and spend more time focusing on what matters most—teaching."
    return (
        <Box sx={{ flexGrow: 1, }}>
            <AppBar position="static" style={{ backgroundColor: '#954535' }}>
                <Toolbar>
                    <IconButton
                        size="large"
                        edge="start"
                        color="inherit"
                        aria-label="menu"
                    // sx={{ mr: 2 }}
                    >
                        <img width={85} src="/icon1.png" alt="icon" />
                    </IconButton>
                    <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                        <Link to={'/'} className='fw-bold fs-4 text-white text-decoration-none'>MYAttendance</Link>
                    </Typography>
                    <Link to={'/RegisterStudent'} className='fw-bold text-light text-decoration-none mx-3'>Register New Student</Link>
                    <Link to={'/ViewAttendance'} className='fw-bold text-light text-decoration-none mx-3'>View Attendance</Link>
                    <Tooltip title={title}>
                        <Link className='fw-bold text-light text-decoration-none mx-3'>About Us</Link>
                    </Tooltip>
                </Toolbar>
            </AppBar>
        </Box>
    )
}

export default Header
