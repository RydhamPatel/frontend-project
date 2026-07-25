import React from 'react'
import { LuLeafyGreen } from "react-icons/lu";
const Card = ({name,price,id,type,image}) => {
  return (
    <div className='flex flex-col w-65  bg-white p-3 rounded-md gap-3 border-4 hover:border-green-500 border-transparent transition-all duration-300'>

      <div>

        <img className='h-40 w-full object-cover rounded-md'
         src={image} />

      </div>

      <div className='font-bold text-xl'>
        {name}
      </div>

      <div className='flex justify-between font-medium text-green-400'>
        <div>
          Rs {price}/-
        </div>

        <div className='flex items-center gap-1'>
          <LuLeafyGreen />
          <span>{type}</span>
        </div>

      </div>

      <button className='bg-green-400 rounded-md py-1 font-medium'>Add To Dish</button>
    </div>
  )
}

export default Card
