import Run from './state.jsx'
import Api from './api.jsx'
import './App.css'
import { Suspense } from 'react'


    const url = "https://jsonplaceholder.typicode.com/users"
    // const response = fetch(url).then(res => res.json())

    const responses = async()=>{
      const res = await fetch(url)
      const data = await res.json()
      return data
    }

function App() {


  return (
    <>
      {/* <h1>Lets learn state management</h1>
      <Run></Run> */}

      {/* <Suspense fallback="Loading...">
      <Api response ={responses()}></Api>
      </Suspense> */}
      <Suspense fallback="Loading...">
      <Api></Api>
      </Suspense>
    </>
  )
}

export default App
