import React from 'react'
import { MdFastfood } from "react-icons/md";
import { FaSearch } from "react-icons/fa";
import { FiShoppingBag } from "react-icons/fi";


const Nav = () => {
  return (
    <div className='flex justify-between'>
      <div className='bg-white w-15 h-15 text-green-300  shadow-md text-4xl flex justify-center items-center  rounded-full'>
        <MdFastfood />

      </div>

      <form className='bg-white h-15 w-[70%] flex items-center gap-5 shadow-md rounded'>
        <FaSearch className='text-green-300 ml-3' />

        <input
          className='bg-white w-full border-none outline-none pr-10 '
          type='search' placeholder='Search Your Food' />
      </form>

      <div className='bg-white w-15 h-15 relative shadow-md text-green-300 text-4xl flex justify-center items-center rounded'>
        <FiShoppingBag /><span className='absolute top-0 right-0.5 text-sm font-bold' >0</span>

      </div>
    </div>
  )
}

export default Nav
