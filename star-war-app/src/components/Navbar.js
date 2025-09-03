import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className='bg-pink-500 shadow-lg flex items-center justify-around py-3 px-32 fixed top-0 left-0 w-full'>
      <div className='flex items-center gap-5 text-black'>
      <Link to='/' className='py-1 px-3 text-lg font-light text-white hover:text-white-300 rounded-2xl hover:bg-rose-700  transition duration-300'>Home</Link>
      <Link to='/people' className='py-1 px-3 text-lg font-light text-white hover:text-white-300 rounded-2xl hover:bg-rose-700  transition duration-300'>People</Link>
      <Link to='/planets' className='py-1 px-3 text-lg font-light text-white hover:text-white-300 rounded-2xl hover:bg-rose-700  transition duration-300'>Planets</Link>
      <Link to='/species' className='py-1 px-3 text-lg font-light text-white hover:text-white-300 rounded-2xl hover:bg-rose-700  transition duration-300'>Species</Link>
      <Link to='/vehicles' className='py-1 px-3 text-lg font-light text-white hover:text-white-300 rounded-2xl hover:bg-rose-700 transition duration-300'>Vehicles</Link>
      <Link to='/starships' className='py-1 px-3 text-lg font-light text-white hover:text-white-300 rounded-2xl hover:bg-rose-700 transition duration-300'>Starships</Link>
      </div>
     
    </nav>
  )
}

export default Navbar
