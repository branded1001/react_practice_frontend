import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './component/Home'
import Services from './component/Services'
import About from './component/About'
import Contact from './component/Contact'
import SignUpForm from './component/SignUpForm'
import SignInForm from './component/SignInForm'
const MainRoute = () => {
  return (

<div>
  {/* <h1>Welcome to the Main Route</h1> */}
<Routes>

<Route path='/' element={<Home/>} />
<Route path='/services' element={<Services/>} /> 
<Route path='/about' element={<About/>} />
<Route path='/contact' element={<Contact/>} />
<Route path='/signup' element={<SignUpForm/>} />
<Route path='/signin' element={<SignInForm/>} />

</Routes>

</div>
  )
}

export default MainRoute
