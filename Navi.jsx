import { AppBar, Badge, Box, Container, IconButton, InputBase, Paper, Toolbar, Typography } from '@mui/material'
import React from 'react'
import MenuIcon from "@mui/icons-material/Menu";
import MailIcon from '@mui/icons-material/Mail';
import NotificationsIcon from '@mui/icons-material/Notifications';
import SearchIcon from '@mui/icons-material/Search';
import MoreVertIcon from '@mui/icons-material/MoreVert';

import { ShoppingCart } from '@mui/icons-material';

export default function Navi() {
  return (
    <Container >
        <AppBar  position="static" sx={{backgroundColor:"#FFD700", margin:"0"}}>
            <Toolbar sx={{maxHeight:100}}>
                <IconButton>
                    <MenuIcon/>
                </IconButton>
                <h4 style={{color:"black"}}>Welcome</h4><Typography variant="h4" color="primary"> Shop4u</Typography>
            <Paper elevation={0} sx={{display: "flex", alignItems: "center", ml: 5, px: 1, width: 350, border: "1px solid #ccc",borderRadius: 2}}>
                <SearchIcon  sx={{ fontSize: 20, color: "gray" }}/>
                <InputBase placeholder="Search Product"  sx={{ ml: 1, flex: 1 }}/>
            </Paper>                  
             <Box sx={{flexGrow:1, display:"flex", justifyContent:"flex-end", gap:1}}>
            <IconButton >
                <Badge badgeContent={2} color="error">
                <MailIcon/>
                </Badge>
            </IconButton>
            <IconButton>
                <Badge badgeContent={2} color="error">
             <NotificationsIcon />
             </Badge>
            </IconButton>
            <IconButton>
            <Badge badgeContent={8} color='error'>
                    <ShoppingCart/>
            </Badge>           
            </IconButton>
            <IconButton>
                <MoreVertIcon/>
            </IconButton>
        </Box>
          </Toolbar>
        </AppBar>
       
    </Container>
  )
}
