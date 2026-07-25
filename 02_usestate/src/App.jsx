import React, { useState } from 'react'

const App = () => {
const [num, setnum] = useState(0)

function increse(){
  setnum(num+1)
}
function decrese(){
  setnum(num-1)
}

  return (
    <div className='d1' >
      <div className='d2' >
      <h1 className='h' >{num}</h1>
      <button  className='b increase ' onClick={increse} >Increse</button>
      <button className='b decrease' onClick={decrese} >Decrese</button>
    </div>
    </div>
  )
}

export default App
