import React, {useState} from "react";
import { Panel } from "primereact/panel";
import { Calendar } from 'primereact/calendar';
import { Dropdown } from 'primereact/dropdown';
import { Editor } from 'primereact/editor';
import { InputNumber } from 'primereact/inputnumber';
import { RadioButton } from "primereact/radiobutton";
import { Button } from "primereact/button";

//====================================



//====================================

function RegistrarLecturaForm({onCreateLectura= (lectura) => {} }) {
    // States
        /// Fecha
    const [fecha, setFecha] = useState(null);
        /// Medidor Seleccionado
    const [medidorselec, setMedidorselec] = useState(null);
    const medidores = [
        { valor: '01'},
        { valor: '02'},
        { valor: '03'},
        { valor: '04'},
        { valor: '05'},
        { valor: '06'},
        { valor: '07'},
        { valor: '08'},
        { valor: '09'},
        { valor: '10'},
    ];
        /// Direccion Editor
    const [direccionEditor, setDireccionEditor] = useState('');
        /// Valor InputNumber
    const [valor, setValor] = useState(0);
        /// Tipo de Medida RadioButton
    const [tipoMedida, setTipoMedida] = useState('');
        /// Función para crear entrada
    const handleClick = ()=>{
        const lectura = {fecha, medidorselec, direccionEditor, valor, tipoMedida};
        onCreateLectura(lectura);
    };

    return (
        <Panel header="Registrar Lectura" className="card">
            <div className="card flex justify-content-center mb-3">
                <label htmlFor="calendario" className="font-bold block mb-2">Indique Fecha: </label>
                <Calendar value={fecha} onChange={(e) => setFecha(e.value)} dateFormat="dd-MM-yy" showTime hourFormat="24"/>
            </div>
            <div className="card flex justify-content-center mb-3">
                <label htmlFor="medidor" className="font-bold block mb-2">Indique Medidor: </label>
                <Dropdown value={medidorselec} onChange={(e) => setMedidorselec(e.value)} options={medidores} optionLabel="valor" 
                placeholder="Selecciona un medidor" className="w-full md:w-14rem" />
            </div>
            <div className="card mb-3">
                <label htmlFor="direccion" className="font-bold block mb-2">Indique Dirección: </label>
                <Editor value={direccionEditor} onTextChange={(e) => setDireccionEditor(e.htmlValue)} style={{ height: '150px' }} />
            </div>
            <div className="flex-auto mb-3">
                <label htmlFor="integeronly" className="font-bold block mb-2">Indique Valor: </label>
                <InputNumber inputId="integeronly" value={valor} onValueChange={(e) => setValor(e.value)} min={0} max={500} useGrouping={false} minFractionDigits={0}/>
                <label htmlFor="integeronly" className="font-bold block mb-2"> (de 0 a 500) </label>
            </div>
            
            <div className="card flex justify-content-center mb-3">
                <label htmlFor="direccion" className="font-bold block mb-2">Indique Tipo de Medida: </label>
                <div className="flex flex-wrap gap-3">
                    <div className="flex align-items-center mt-1">
                        <RadioButton inputId="Kilowatts" name="tipoMedida" value="Kilowatts" onChange={(e) => setTipoMedida(e.value)} checked={tipoMedida === 'Kilowatts'} />
                        <label htmlFor="Kilowatts" className="ml-2">Kilowatts</label>
                    </div>
                    <div className="flex align-items-center">
                        <RadioButton inputId="Watts" name="tipoMedida" value="Watts" onChange={(e) => setTipoMedida(e.value)} checked={tipoMedida === 'Watts'} />
                        <label htmlFor="Watts" className="ml-2">Watts</label>
                    </div>
                    <div className="flex align-items-center">
                        <RadioButton inputId="Temperatura" name="tipoMedida" value="Temperatura" onChange={(e) => setTipoMedida(e.value)} checked={tipoMedida === 'Temperatura'} />
                        <label htmlFor="Temperatura" className="ml-2">Temperatura</label>
                    </div>
                </div>
            </div>

            <div className="p-3">
                <Button label="Confirmar Registro" onClick={handleClick}></Button>
            </div>
            


            
        </Panel>
        );
}

export default RegistrarLecturaForm;