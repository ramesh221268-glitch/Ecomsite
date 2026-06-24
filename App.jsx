import React from 'react'
import  Container  from '@mui/material/Container'
import TopMenu from './Travelweb/TopMenu'
import Left from './Travelweb/Left'
import Center from './Travelweb/Center'
import Right from './Travelweb/Right'
import Stack  from '@mui/material/Stack'
import { Box } from '@mui/material'
import Navi from './Ecomsite/Navi'

import Product from './Ecomsite/Product'

export default function App() {
  return (
    <Container>
      <Navi/>
      <Product/>
        {/* <Box sx={{ bgcolor:"blueviolet", color:"white", padding:"20px"}}>
            <TopMenu/>
        </Box>
<Stack direction="row" spacing={2} sx={{justifyContent:"space-between"}}> 
<Left/>
<Center/>
<Right/>
</Stack> */}
    </Container>
  )
}
