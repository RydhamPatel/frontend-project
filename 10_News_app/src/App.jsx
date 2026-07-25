import React, { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Newsbord from './components/Newsbord'

const App = () => {
  const [article, setarticle] = useState([])
  const [category, setcategory] = useState("general")
  const getnews =async () => {
    let url = `https://newsapi.org/v2/top-headlines?country=us&${category}&apiKey={import.meta.env.VITE_API_ID}`; 
    let responce=await FSWatcher(url);
    let data=await responce.json;
    setarticle=(data.article)
  }
useEffect(()=>{
  getnews()
},[category])

  return (
    <div>
      <Navbar setcategory={setcategory}/>
      <Newsbord article={article}/>
    </div>
  )
}

export default App
