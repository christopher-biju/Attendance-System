import React from 'react'
import { Link } from 'react-router-dom'

function Home() {
  return (
    <>
      {/* landing  ,backgroundSize:'cover' */}
      <div style={{ height: '100vh', background: 'url(/landing.png)', backgroundAttachment: 'fixed', backgroundSize: 'cover' }} className='d-flex justify-content-center align-items-center'>
        <div style={{ backgroundColor: 'rgba(0,0,0,0.4)' }} className='text-center rounded p-5 w-50 text-light'>
          <h1>Designed To Get Hired. Your Skills, Your Story, Your Next Job - All In One </h1>
          <Link to={'/resume'} style={{ backgroundColor: '#5f2322' }} className='btn text-light'>Make Your RESUME With AI</Link>
        </div>
      </div>
    </>
  )
}

export default Home
