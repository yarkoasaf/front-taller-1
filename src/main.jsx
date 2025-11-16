import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.scss'
import App from './App.jsx'

import { PrimeReactProvider } from 'primereact/api'

import { createBrowserRouter, RouterProvider } from 'react-router-dom'

const router = createBrowserRouter([
  {path: "/", element: <App />},
  {path: "*", element: <div>404 Not Found</div>},
  {path: "/about", element: <div>About Page</div>},
  {path: "/contact", element: <div>Contact Page</div>}
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PrimeReactProvider>
      <RouterProvider router={router} />
    </PrimeReactProvider>
  </StrictMode>,
)
