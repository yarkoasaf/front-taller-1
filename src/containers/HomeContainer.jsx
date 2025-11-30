import React from 'react'
import { Toast } from 'primereact/toast';


const HomeContainer = () => {
    const toast = React.useRef(null);

    return (
        <>
        <Toast ref={toast}></Toast>
        <div className="home-container">
            <h1>Descripción del proyecto:</h1>
            <p>Este proyecto es una aplicación web desarrollada para gestionar y registrar lecturas de medidores. Permite a los usuarios ingresar nuevas lecturas, visualizar mediciones existentes y administrar los datos de manera eficiente.</p>
            <p>Además, la nueva funcionalidad rescata datos de la PokeAPI para mostrar información detallada sobre diferentes Pokemones (se escribe Pokémon, pero nadie le dice así).</p>
            <h2>Integrantes:</h2>
            <ul>
                <li>Yarko Bahamonde</li>
            </ul>
        </div>
        </>
    )
}

export default HomeContainer



