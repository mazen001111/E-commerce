import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Settings from './pages/Settings'
import Bills from './pages/Bills'
import Messages from './pages/Messages'
import Food_and_drinks from './pages/Food_and_drinks'
import Dasboard from './pages/Dasboard'
import Login from './pages/Login'
import Register from './pages/Register'
import { Toaster } from 'react-hot-toast'
import MainLayout from './layout/MainLayout'
import MainPage from './pages/MainPage'

export default function App() {
  return (
    <BrowserRouter >
    <Toaster/>
      <Routes>
        <Route path='/' element={<MainLayout />}>
          <Route index element={<MainPage/>} />
          <Route path='Dashboard' element={<Dasboard />} />
          <Route path='Food_and_drinks' element={<Food_and_drinks />} />
          <Route path='Messages' element={<Messages />} />
          <Route path='Bills' element={<Bills />} />
          <Route path='Settings' element={<Settings />} />
        </Route>
        <Route path='/Login' element={<Login />} />
        <Route path='/Register' element={<Register />} />
        <Route path='*' element={<p>Error 404 | Page not found</p>} />

      </Routes>

    </BrowserRouter>
  )
}
