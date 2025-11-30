import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.scss'

import MainContainer from './containers/MainContainer.jsx'
import HomeContainer from './containers/HomeContainer.jsx'
import ImplementacionContainer from './containers/ImplementacionContainer.jsx'
import MedicionesExistentesContainer from './containers/MedicionesExistentesContainer.jsx'
import RegistrarLecturaContainer from './containers/RegistrarLecturaContainer.jsx'

import { PrimeReactProvider } from 'primereact/api'

import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { PokeapiProvider } from './context/PokeapiContext.jsx'

const router = createBrowserRouter([
  {
    path: '/', 
    element: <MainContainer />,
    children:[
      {path: '/', element: <HomeContainer />},
      {path: '/Implementacion', element: <ImplementacionContainer />},
      {path: '/Registrar-Lectura', element: <RegistrarLecturaContainer />},
      {path: '/Mediciones-Existentes', element: <MedicionesExistentesContainer />}
    ]
  },
  {path: '*', element: <div>404 Not Found</div>}
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PrimeReactProvider>
      <PokeapiProvider>
        <RouterProvider router={router} />
      </PokeapiProvider>
    </PrimeReactProvider>
  </StrictMode>,
)
