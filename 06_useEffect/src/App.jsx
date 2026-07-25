import React, { useEffect, useState } from 'react'

const App = () => {

  const [num1, setnum1] = useState(0)
  const [num2, setnum2] = useState(0)

  function getData() {
    console.log("decreasing value");
    setnum1(num1 + 1)
  }
  function getData2() {
    console.log("increasing value")
    setnum2(num2 - 1)
  }


  return (
    <div>
      <h1> value of num1= {num1}</h1>
      <h1> value of num1= {num2}</h1>


      <button onClick={getData} >increase value</button>
      <button onClick={getData2} >decrease value</button>

    </div>
  )
}

export default App
