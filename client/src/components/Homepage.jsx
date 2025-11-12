import React from 'react'
import Navbar from '../pages/Navbar'
import Footer from '../pages/Footer'
import { Outlet } from 'react-router-dom'

const Homepage = () => {
  return (
    <div className="min-h-screen flex flex-col">
      
      <Navbar title="Sohany Music"/>
      <main className="flex-1 w-full">
        <Outlet/>
      </main>
      <Footer/> 
    </div>
  )
}

export default Homepage