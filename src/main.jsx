import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.scss'

import MainContainer from './containers/MainContainer.jsx'
import MedicionesExistentesContainer from './containers/MedicionesExistentesContainer.jsx'
import RegistrarLecturaContainer from './containers/RegistrarLecturaContainer.jsx'

import { PrimeReactProvider } from 'primereact/api'

import { createBrowserRouter, RouterProvider } from 'react-router-dom'

const router = createBrowserRouter([
  {
    path: '/', 
    element: <MainContainer />,
    children:[
      {path: '/', element: <div>Home</div>},
      {path: '/Registrar-Lectura', element: <RegistrarLecturaContainer />},
      {path: '/Mediciones-Existentes', element: <MedicionesExistentesContainer />}
    ]
  },
  {path: '*', element: <div>404 Not Found</div>}
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PrimeReactProvider>
      <RouterProvider router={router} />
    </PrimeReactProvider>
  </StrictMode>,
)
