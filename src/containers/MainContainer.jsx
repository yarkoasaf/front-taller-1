import React from 'react'
import { Menubar } from 'primereact/menubar'
import { Outlet, useNavigate } from 'react-router-dom'
//

//
const MainContainer = () => {
  const navigate = useNavigate();

  const items = [
        {
            label: 'Home',
            icon: 'pi pi-home',
            command: () => navigate('/')
        },
        {
            label: 'Registrar Lectura',
            icon: 'pi pi-star',
            command: () => navigate('/Registrar-Lectura')
        },
        {
            label: 'Mediciones Existentes',
            icon: 'pi pi-star',
            command: () => navigate('/Mediciones-Existentes')
        },
    ];
  
  const start = (<img alt="logo" src="https://primefaces.org/cdn/primereact/images/logo.png" height="40" className="mr-2" style={{ cursor: 'pointer' }} role="button" tabIndex={0} onClick={() => navigate('/')}/>);

  return (
    <div className="card">
      <Menubar model={items} start={start}/>
      <main className='app-content' style={{padding: '1rem'}}>
        <Outlet />
      </main>
    </div>
  )
}

export default MainContainer