import React from 'react'
import Events from '../../Pages/Events/Events'
import Home from '../../Pages/home/Home'
import Login from '../../Pages/LogIn/Login'
import Navbar from '../../Component/Navbar/Navbar'
import Footer from '../Footer/Footer'
import Firstnewpage from '../../newpage/firstnewpage/Firstnewpage'
import { Routes, Route } from 'react-router-dom'
 
const Router = () => {
  return (

    <>
     <Navbar />
     <Routes>

        <Route path='/' element={<Home/>} />
        <Route path='/event' element={<Events/>} />
        <Route path='/login' element={<Login/>} />
        <Route path='/Firstnewpage/:id' element={<Firstnewpage/>} />
         
     </Routes>

     <Footer />
    </>
    
  )
}

export default Router