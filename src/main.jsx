import { StrictMode, Suspense } from 'react'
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
import InstallList from './Pages/InstallList/InstallList.jsx';
import Error from './Pages/Error/Error.jsx';



let router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement : <Error></Error>,
    children: [
      {
        index: true, 
        element:<Home></Home>
      },
      {
        path: '/apps',
        Component: AllApps,
      },
      {
        path: '/appdetails/:id',
        loader: () => fetch('../public/data.json'),
        Component: AppDetails,
      },
      {
        path: 'installed',
        loader: () => fetch('../public/data.json'),
        element: 
          <InstallList></InstallList>

      }
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />,
  </StrictMode>,
)
