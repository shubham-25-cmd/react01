import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='bg-pink-800 flex  justify-center px-14 py-7'>
      <div className='flex gap-6'>
        <Link to="/Navbar"> Navbar</Link>
         <Link to="/About"> About</Link>
          <Link to="/Home"> Home</Link>
      </div>
    </div>
  )
}

export default Navbar
