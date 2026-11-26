import { useState } from 'react'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Header from './components/Header'
import Footer from './components/Footer'
import Marking from './pages/Marking'
import RegisterStudent from './components/RegisterStudent'
import ViewAttendance from './components/ViewAttendance'
import { ToastContainer } from 'react-toastify';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/Marking' element={<Marking />} />
        <Route path='/RegisterStudent' element={<RegisterStudent />} />
        <Route path='/ViewAttendance' element={<ViewAttendance />} />
      </Routes>
      <Footer />
      <ToastContainer position="top-center" theme="colored" autoClose={3000} hideProgressBar />
    </>
  )
}

export default App
