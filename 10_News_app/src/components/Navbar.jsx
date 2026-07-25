import React from 'react'

const Navbar = (props) => {
  return (
    <div className='bg-gray-900 text-white  p-3 flex gap-5'>
      <button className='bg-white text-black p-1 rounded font-bold'>NewMsg</button>
      <button>Technology</button>
      <button>Business</button>
      <button>Health</button>
      <button>Sports</button>
      <button>Entertainment</button>
    </div>
  )
}

export default Navbar
