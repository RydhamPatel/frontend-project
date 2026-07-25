import React from 'react'

const Game = () => {
    return (
        <div className='  text-center flex flex-col justify-center items-center '>
             <h1 className='font-bold text-white text-3xl mb-3'>Tic Tac Toe in
                 <span className='text-green-300'> React</span></h1>
            <div className='flex flex-col gap-0.5'>

                <div className='flex justify-center item-center gap-0.5   '>
                    <div className='w-23 h-23 bg-gray-700 rounded gap-1'></div>
                    <div className='w-23 h-23 bg-gray-700 rounded gap-1'></div>
                    <div className='w-23 h-23 bg-gray-700 rounded gap-1'></div>
                </div>

                <div className='flex justify-center item-center gap-0.5   '>
                    <div className='w-23 h-23 bg-gray-700 rounded gap-1'></div>
                    <div className='w-23 h-23 bg-gray-700 rounded gap-1'></div>
                    <div className='w-23 h-23 bg-gray-700 rounded gap-1'></div>
                </div>

                <div className='flex justify-center item-center gap-0.5   '>
                    <div className='w-23 h-23 bg-gray-700 rounded gap-1'></div>
                    <div className='w-23 h-23 bg-gray-700 rounded gap-1'></div>
                    <div className='w-23 h-23 bg-gray-700 rounded gap-1'></div>
                </div>

            </div>
             <button className='bg-gray-700 text-green-300 font-bold text-2xl py-2 px-8 mt-3 rounded-4xl'>Reset</button>
        </div>
    )
}

export default Game
        