import React from 'react'

const App = () => {
  return (
    <div className='flex h-screen font-bold gap-10 p-8 text-center bg-gray-500'>
      <form className='flex flex-col w-1/2 p-8 gap-10 bg-' >
        <h1>NOTES</h1>
        <input className='outline-none text-black  bg-red-200 w-full' type='text' placeholder='Enter tittle' />
        <textarea className=' text-black  bg-red-200 w-full outline-none h-40 rounded'
          type="text" placeholder='Enter content'
        />
        <button className='bg-blue-200 w-full rounded active:scale-95'
        >Add Task</button>
      </form>
      <div className='bg-blue-300 h-full w-full' >
        <h1 className='text-3xl'
        >Resent note</h1>
        <div id='box' className='flex flex-wrap gap-5 justify-center border-1-2' >
          <div className='w-60 h-70 rounded-xl p-0 overflow-hidden reltive'>
            <img className='w-full h-full  object-cover' src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlOpaMi2ejUhIxkvuH8nmsPv9HCdfzFe5CChKvU_FhFQ&s=10' />
            <div className='w-full h-full absolute top-0 left-0 flex flex-col justfy-between item-center' >
              <div>
                <h1  className='font-bold text-black pt-6 text-center text-xl'
                 >hi</h1>
                 <p className='text-gray-900 pt-4 font-bold text-ceter' >ackbn ioufw</p>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  )
}

export default App
