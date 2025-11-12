import React from 'react'
// import Homepage from './components/Homepage'
import { Outlet } from 'react-router-dom'
// import Gallery from './pages/Gallery'
// import ContactUs from './pages/ContactUs'
// import Term_Condition from './pages/Term_Condition'
// import ChannelData from './channel_data/ChannelData'
// import Login from './manage/Login'
// import Dashboard from './manage/Dashboard'
import Navbar from './pages/Navbar'
import Footer from './pages/Footer'





const App = () => {
  return (
    <div>
       {/* <Routes>
      <Route path="/" element={<Homepage />} />
      <Route path="/gallery" element={<Gallery />} />
      <Route path="/contact" element={<ContactUs />} />
      <Route path="/terms" element={<Term_Condition  />} />
      <Route path="/channel/:channelId" element={<ChannelData />} />
      <Route path="/manage" element={<Login />}/>
      <Route path="/manage/dashboard" element={<Dashboard />}/>
    </Routes> */}
    <Navbar/>
    <Outlet/>
    <Footer/>
    </div>
  )
}

export default App


