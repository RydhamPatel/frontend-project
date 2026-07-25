import React from 'react'
import paper from './assets/papper.jpg'
import rock from './assets/rock.jpg'
import scissor from './assets/scissors.jpg'
const App = () => {
  return (
    <div>
      <div className=' bg-blue-950 text-white font-bold p-4 text-2xl text-center '>
        <h1>MADE BY ME</h1>
        <h1>ROCK PAPER SCISSOR</h1>
      </div>

      <div className='flex justify-center item-center mt-20 gap-20'>

        <img className='w-40 h-40 object-cover rounded-full hover:scale-110  hover:opacity-40 ' src={paper} />
        <img className='w-40 h-40 object-cover rounded-full hover:scale-110  hover:opacity-40 ' src={rock} />
        <img className='w-40 h-40 object-cover rounded-full hover:scale-110  hover:opacity-40 ' src={scissor} />
      </div>

      <div className='flex justify-center mt-15 gap-20 font-bold text-2xl ' >
        <div>
          <p className='flex justify-center items-center'>0</p>
          <p>YOU</p>
        </div>
        <div>
          <p className='flex justify-center items-center'>0</p>
          <p>COMP</p>
        </div>
      </div>
      <div className=' flex justify-center  mt-10 gap-20 font-bold text-2xl ' >
        <h1 className='bg-blue-950 rounded p-2' >Play your game</h1>
      </div>
    </div>
  )
}

export default App
