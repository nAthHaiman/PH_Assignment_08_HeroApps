import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import Root from './Pages/Root/Root.jsx';
import Home from './Pages/Home/Home.jsx';
import AllApps from './Pages/AllApps/AllApps.jsx';
import AppDetails from './Pages/AppDetails/AppDetails.jsx';

let router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children : [
      {
        index : true ,
        loader : () => fetch('/public/data.json'), 
        Component : Home
      },
      {
        path : '/apps' , 
        loader : () => fetch('/public/data.json'), 
        Component : AllApps ,
      },
      {
        path : '/appdetails/:id',
        loader : () => fetch('/public/data.json'),
        Component : AppDetails,
      },
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />,
  </StrictMode>,
)
