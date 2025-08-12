import React from 'react'

import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import AdminHome from './pages/AdminHome'
import AdminLogin from './pages/AdminLogin'
import Profile from './pages/Profile'

function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/profile' element={<Profile />} />
          <Route path='login/' element={<Login />} />
          <Route path='signup/' element={<Signup />} />
          <Route path='admin/home/' element={<AdminHome />} />
          <Route path='admin/login/' element={<AdminLogin />} />
        </Routes>
      </BrowserRouter>

    </div>
  )
}

export default App
