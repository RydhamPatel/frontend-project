import React from 'react'
import { TiThSmallOutline } from "react-icons/ti";
import { MdOutlineFreeBreakfast } from "react-icons/md";
import { LuSoup } from "react-icons/lu";
import { CiBowlNoodles } from "react-icons/ci";
import { MdOutlineFoodBank } from "react-icons/md";
import { GiFullPizza } from "react-icons/gi";
import { LiaHamburgerSolid } from "react-icons/lia";

const Category = [
  {
    id: 1,
    name: "All",
    icon: <TiThSmallOutline  className='text-4xl text-green-400'/>
  },

  {
    id: 2,
    name: "breakfast",
    icon: <MdOutlineFreeBreakfast className='text-4xl text-green-400' />
  },

  {
    id: 3,
    name: "soups",
    icon: <LuSoup className='text-4xl text-green-400' />
  },

  {
    id: 4,
    name: "pasta",
    icon: <CiBowlNoodles  className='text-4xl text-green-400'/>
  },

  {
    id: 5,
    name: "main_course",
    icon: <MdOutlineFoodBank  className='text-4xl text-green-400'/>
  },

  {
    id: 6,
    name: "pizza",
    icon: <GiFullPizza  className='text-4xl text-green-400'/>
  },

  {
    id: 7,
    name: "burger",
    icon: <LiaHamburgerSolid className='text-4xl text-green-400' />
  },
]

export default Category
