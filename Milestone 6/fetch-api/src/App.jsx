import { useEffect, useState } from 'react'
import './App.css'
// import Post from './post.jsx'




function App() {

  const [count, setCount] = useState(0)

  const [posts, setPost] = useState([])
useEffect(()=>{
  fetch('https://jsonplaceholder.typicode.com/posts')
  .then(res => res.json())
  .then(data => setPost(data))
},[])



  console.log(data);

  const setcount=()=>{
    const newCount = count+1
    setCount(newCount)
  }
  const setMinusCount=()=>{
    const newCount = count-1
    setCount(newCount)
  }

  const [isVisible, setIsVisible] = useState('false')

  return (
    <>
      {/* <Post posts={posts}></Post> */}
      {/* <h1>Count: {count}</h1>
      <button onClick={setcount}>Click here</button>
      <button onClick={setMinusCount}>Click here</button> */}
     <div className='card'>
      <button onClick={()=> setIsVisible(!isVisible)}>
        {
          isVisible? 'Hide Text' : 'Show Text'
        }
      </button>

      {
        isVisible &&(
          <p>Amar Sonar Bangla</p>
        )
      }

     </div>

    </>
  )
}

export default App
