import RootLayout from '../RootLayout.jsx'
import Home from '../pages/Home'
import Apps from '../pages/Apps'
import Installation from '../pages/Installation'
import NotFound from '../pages/NotFound.jsx'
import { RouterProvider, createBrowserRouter } from 'react-router'
import AppsDetails from '../pages/AppsDetails.jsx'

const route =createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [{
      index: true,
      Component: Home
    },
    {
      path: "apps",
      Component: Apps
    },
    {
      path: "apps/:id",
      Component: AppsDetails
    },

    {
      path: "installation",
      Component: Installation
    }
  ],
  errorElement: <NotFound/>
  }

]);

export default route;
