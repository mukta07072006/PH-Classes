
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from 'react-router'
import route from './routes/routes.jsx'
import Installed from './components/Contexts/Installed.jsx'



createRoot(document.getElementById('root')).render(
  <Installed>

    <RouterProvider router={route}/>
  </Installed>
  
)
