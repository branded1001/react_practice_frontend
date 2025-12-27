import React from 'react';
import Header from './component/Header';
import MainRoute from './MainRoute';
import Footer from './component/Footer';
import { Box } from '@mui/material'; 
import { BrowserRouter } from 'react-router-dom';


function App() {
  return (
    <BrowserRouter>
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      
      <Header />
    
    
      <Box component="main" sx={{ flexGrow: 1 }}>
        <MainRoute />
      </Box>

     
      <Footer />

    </Box>
    </BrowserRouter>
  );
}

export default App;
