import React, {useEffect, useRef, useState} from 'react'
import MedicionesExistentesTable from '../components/MedicionesExistentesTable'
import { getLecturas, removeLectura } from '../services/LecturaService'
import { Toast } from 'primereact/toast';


const MedicionesExistentesContainer = () => {
    const toast = useRef(null);

    const [lecturas, setLecturas] = useState([]);

    useEffect(() => {
        setLecturas(getLecturas());
    }, []);

    const handleRemoveLectura = (lectura) => {
        removeLectura(lectura);
        setLecturas(getLecturas());
        toast.current.show({severity:'success', summary: 'Lectura descartada', detail:'La lectura ha sido descartada correctamente', life: 3000});

    };

    return (
        <>
        <Toast ref={toast}></Toast>
            <MedicionesExistentesTable lecturas={lecturas} onRemoveLectura={handleRemoveLectura}></MedicionesExistentesTable>
        </>
    )
}

export default MedicionesExistentesContainer



