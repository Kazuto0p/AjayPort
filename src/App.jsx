import React from 'react'
import { BrowserRouter, Route, Router, Routes } from 'react-router-dom'
import Home from './Page/Home'
// import Nav from './Components/Nav/Nav'

const App = () => {
  return (
    
    <BrowserRouter>
    
    <Routes>
      <Route path='/' element={<><Home/></>}/>
    </Routes>
    </BrowserRouter>
  )
}

export default App