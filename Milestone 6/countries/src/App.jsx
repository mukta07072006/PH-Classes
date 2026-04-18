import { Suspense } from 'react'
import './App.css'
import Countries from './countries'
import Header from './components/header'



  const response = fetch('https://openapi.programming-hero.com/api/all').then(res=>res.json())


function App() {

  return (
    <>
        <Header></Header>
        <Suspense fallback='Loading...'>
        <Countries response={response}></Countries>

        </Suspense>
    </>
  )
}

export default App
