import React, { useState } from 'react'
import Nav from './Nav'
import Category from '../../Category'
import Card from '../components/Card'
import { food_items } from '../food'

const Home = () => {
  const [foodcategories, setfoodcategories] = useState(food_items)
  function filter(category) {
     
    if (category == "All") {
      setfoodcategories(food_items)
    }
    else {
   
      let newlist = food_items.filter((item) => {
       return (item.food_category==category)
      })
       console.log(newlist)
      setfoodcategories(newlist)
    }
  }

  return (
    <div className='bg-slate-300 w-full min-h-screen  px-6 py-3'>
      <Nav />
      <div className='flex  justify-center items-center gap-5 mt-4'>
        {
          Category.map((item, index) => {
            return (
              <div onClick={()=>{
                 
                filter(item.name)
              }}
               className='bg-white rounded-md hover:bg-green-300 transition-all duration-300 cursor-pointer h-30 shadow-md w-30 flex flex-col justify-center pl-2 font-bold'
                key={index}>
                {item.icon}
                {item.name}
              </div>
            )
          })
        }
      </div>

      <div className='flex flex-wrap justify-center items-center gap-5 mt-5 '>
        {
          foodcategories.map((item, index) => {
            return (
              <Card key={index} name={item.food_name} price={item.price} type={item.food_type} id={item.id} image={item.food_image} />
            )
          })
        }
      </div>

    </div>
  )
}

export default Home
