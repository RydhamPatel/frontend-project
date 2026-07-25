import React from 'react'
import { FaSearch } from "react-icons/fa";
import sun from '../assets/sun-icon-clipart-md.png'
import { MdOutlineWaves } from "react-icons/md";
import { FaWind } from "react-icons/fa";
const Card = () => {
    return (
        <div className=' flex justify-center item-center ' >

            <div className='bg-linear-to-b from-blue-400 to-blue-900 h-90 w-75 p-7 rounded-xl'>

                <div className=' flex justify-center gap-5 ' >

                    <input className='bg-white rounded-full p-1 border-none pl-4'
                        type='text' placeholder='Search...' />

                    <button className='bg-white p-3 rounded-full' ><FaSearch /></button>
                </div>

                <div className='flex justify-center mt-8' >
                    <img className='w-20 h-20'
                        src={sun} />
                </div>

                <div className='text-white' >
                    <div className='flex justify-center mt-6 text-3xl font-bold  '>
                        <h1>16&deg; c</h1>
                    </div>
                    <div className='flex justify-center text-2xl '>
                        <p>London</p>
                    </div>
                </div>

                <div className='flex justify-between text-white mt-5'>
                    
                    <div className='flex gap-2'>
                        <MdOutlineWaves className='mt-1'/>
                        <div>
                            <h3>91%</h3>

                            <p>Humidity</p>
                        </div>
                    </div>

                    <div className='flex gap-2'>
                        <FaWind className='mt-1'/>
                        <div>
                            <h3>3.6 Km/h</h3>

                            <p>Wind Speed</p>
                        </div>
                    </div>
                </div>

            </div>

        </div>
    )
}

export default Card
