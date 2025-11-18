import React, {useRef} from "react";
import RegistrarLecturaForm from "../components/RegistrarLecturaForm";
import { createLectura, getLecturas } from "../services/LecturaService";
import { Toast } from 'primereact/toast';

const RegistrarLecturaContainer = () => {
    const toast = useRef(null);


    const handleCreateLectura = (lectura) => {

        if(lectura.fecha == null || lectura.medidorselec == null || lectura.direccionEditor === '' || lectura.valor < 0 || lectura.valor > 500 || lectura.tipoMedida === '') {
            toast.current.show({severity:'error', summary: 'Error en el registro', detail:'Por favor complete todos los campos correctamente', life: 3000});
            return;
        }
        createLectura(lectura);
        toast.current.show({severity:'success', summary: 'Registro de lectura exitoso', detail:'El registro de lectura se ha registrado correctamente', life: 3000});
    }

    return (
        <>
            <Toast ref={toast}></Toast>
            <RegistrarLecturaForm onCreateLectura={handleCreateLectura}></RegistrarLecturaForm>
        </>
    )
}

export default RegistrarLecturaContainer;
