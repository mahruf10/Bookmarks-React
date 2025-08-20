
// import './App.css'
import Header from './components/header'
import Blogs from './components/blogs/blog'
import Bookmarks from './components/bookmarks'
import { useState } from 'react'

function App() {
  const [bookmarks,setbookmarks]=useState([])
  const [readingtime,setreadingtime]=useState([])
  const handlebookmarks=blog=>{
   const newbookmarks=[...bookmarks,blog];
   setbookmarks(newbookmarks);
  }
const handlemarkasread=(time)=>{
console.log('marking read',time);
setreadingtime(parseInt(readingtime+time))
}
  return (
    <>
      <h1></h1>
      <Header></Header>
      <div className='md:flex max-w-6xl mx-auto'>
          <Blogs  handlebookmarks={handlebookmarks} handlemarkasread={handlemarkasread}></Blogs>
          <Bookmarks bookmarks={bookmarks} readingtime={readingtime}></Bookmarks>
      </div>
    
    </>
  )
}

export default App
