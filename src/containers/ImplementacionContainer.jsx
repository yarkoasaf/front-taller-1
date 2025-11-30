import React from 'react'
import { Toast } from 'primereact/toast';
import PokeapiTable from '../components/PokeapiTable';


const ImplementacionContainer = () => {
    const toast = React.useRef(null);

    return (
        <>
        <Toast ref={toast}></Toast>
            <PokeapiTable></PokeapiTable>
        </>
    )
}

export default ImplementacionContainer



