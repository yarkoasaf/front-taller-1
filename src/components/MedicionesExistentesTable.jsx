import React from "react";
import { DataTable} from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from "primereact/button";
import { removeLectura } from "../services/LecturaService";


function MedicionesExistentesTable({lecturas, onRemoveLectura}) {



    // formateando fecha y hora
    ///Formatear fecha
    const fechaTemplate = (rowData) => {
        const d = new Date(rowData.fecha);

        return d.toLocaleDateString("es-CL", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        });
    };
    ///Formatear hora
    const horaTemplate = (rowData) => {
    const d = new Date(rowData.fecha);

    return d.toLocaleTimeString("es-CL", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        });
    };
    // Formatear Valor + tipo de medida
    const valorTipoMedidaTemplate = (rowData) => {
        const simbolos = {'Kilowatts': 'kW', 'Watts': 'W', 'Temperatura': 'C'};
        return `${rowData.valor} ${simbolos[rowData.tipoMedida]}`;
    };

    // Remover lectura
    const removerLectura = (lectura) => {
        onRemoveLectura(lectura);
    };

    const accionesTemplate = (lectura) => {
        return (
            <Button className="p-button-warning" label="Descartar Lectura" onClick={() => removerLectura(lectura)}/>
        );
    };



    return (
        <DataTable value={lecturas}>
            <Column field="fecha" body={fechaTemplate} sortable header="Fecha" />
            <Column body={horaTemplate} header="Hora" />
            <Column field="medidorselec.valor" header="Medidor" />
            <Column body={valorTipoMedidaTemplate} header="Valor" />
            <Column body={accionesTemplate} header="Acciones"/>
        </DataTable>
    );
}

export default MedicionesExistentesTable;