import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router'
import root from './components/root.jsx'
import mobiles from './components/mobiles.jsx'
import Home from './components/Home.jsx'


const router = createBrowserRouter([
  {
    path: '/',
    Component: root,
    children: [
      {index: true  , Component: Home},
      {path: 'mobiles', Component: mobiles},
      {path: 'app', Component: App}
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)
