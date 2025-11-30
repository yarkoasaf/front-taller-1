import React from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';

import { usePokemon } from '../context/PokeapiContext.jsx';

function PokeapiTable() {
const {
    pokemons,
    selectedPokemon,
    loading,
    error,
    nextPage,
    prevPage,
    selectPokemon,
    currentPage,
    totalPages,
} = usePokemon();

// ---------- Helpers de clasificación ----------

  // PokeAPI: weight en hectogramos → kg = weight / 10
function getPesoCategoria(kg) {
    if (kg >= 200) return 'muy pesado'; // 200+ kg
    if (kg >= 80) return 'pesado';      // 80 - 199.9 kg
    if (kg <= 10) return 'ligero';      // 0 - 10 kg
    return 'normal';                    // 10 - 79.9 kg
}

  // PokeAPI: height en decímetros → m = height / 10
function getAlturaCategoria(m) {
    if (m >= 3) return 'muy alto';      // 3+ m
    if (m >= 1.8) return 'alto';        // 1.8 - 2.9 m
    if (m <= 0.6) return 'muy bajo';    // 0 - 0.6 m
    return 'normal';                    // 0.7 - 1.7 m
}

  // ---------- Templates de columnas ----------

const spriteBodyTemplate = (row) => (
    <img
    src={row.sprites.front_default}
    alt={row.name}
    style={{ width: '100px', height: '100px' }}
    />
);

  // Peso: muestra "X.X kg (categoría)"
const pesoBodyTemplate = (row) => {
    const kg = row.weight / 10; // hectogramos → kg
    const categoria = getPesoCategoria(kg);
    return `${kg.toFixed(1)} kg (${categoria})`;
};

  // Altura: muestra "X.X m (categoría)"
const alturaBodyTemplate = (row) => {
    const m = row.height / 10; // decímetros → m
    const categoria = getAlturaCategoria(m);
    return `${m.toFixed(1)} m (${categoria})`;
};

  // Cry (sonido)
const cryBodyTemplate = (row) => {
    const url = row.cries?.latest || row.cries?.legacy;
    if (!url) return <span>Sin audio</span>;

    const handlePlay = () => {
    const audio = new Audio(url);
    audio.play().catch((err) => {
        console.error('No se pudo reproducir el audio', err);
    });
    };

    return (
    <Button
        icon="pi pi-volume-up"
        rounded
        text
        aria-label="Reproducir cry"
        onClick={handlePlay}
    />
    );
};

//======================================================================//
const TYPE_ICON_URLS = {
normal:
    'https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/normal.svg',
fire:
    'https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/fire.svg',
water:
    'https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/water.svg',
electric:
    'https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/electric.svg',
grass:
    'https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/grass.svg',
ice:
    'https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/ice.svg',
fighting:
    'https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/fighting.svg',
poison:
    'https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/poison.svg',
ground:
    'https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/ground.svg',
flying:
    'https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/flying.svg',
psychic:
    'https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/psychic.svg',
bug:
    'https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/bug.svg',
rock:
    'https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/rock.svg',
ghost:
    'https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/ghost.svg',
dragon:
    'https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/dragon.svg',
dark:
    'https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/dark.svg',
steel:
    'https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/steel.svg',
fairy:
    'https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/fairy.svg',
};

// Columna: tipos como íconos
const typesBodyTemplate = (row) => {
return (
    <div style={{ display: 'flex', gap: '0.25rem' }}>
    {row.types.map((t) => {
        const typeName = t.type.name.toLowerCase(); // 'fire', 'water', etc.
        const iconUrl = TYPE_ICON_URLS[typeName];

        // Si no tenemos ícono para ese tipo por algún motivo, mostramos el texto
        if (!iconUrl) {
        return (
            <span
            key={typeName}
            style={{
                padding: '0.1rem 0.4rem',
                borderRadius: '999px',
                fontSize: '0.75rem',
                textTransform: 'capitalize',
                background: '#eee',
            }}
            >
            {typeName}
            </span>
        );
        }

        return (
        <img
            key={typeName}
            src={iconUrl}
            alt={typeName}
            title={typeName}
            style={{ width: '24px', height: '24px' }}
        />
        );
    })}
    </div>
);
};
//======================================================================//




  // ---------- Render ----------

return (
    <div className="card">
    {error && <p style={{ color: 'red' }}>{error}</p>}

    <DataTable value={pokemons} dataKey="id" tableStyle={{ minWidth: '60rem' }}>
        <Column field="id" header="#" />
        <Column field="name" header="Nombre" />
        <Column header="Sprite" body={spriteBodyTemplate} />
        <Column header="Ruido" body={cryBodyTemplate} />
        <Column header="Tipos" body={typesBodyTemplate} />
        <Column header="Peso" body={pesoBodyTemplate} />
        <Column header="Altura" body={alturaBodyTemplate} />
    </DataTable>

    <div className="flex gap-2 mt-3">
        <button onClick={prevPage} disabled={currentPage === 1}>Anterior</button>
        <span>  Página {currentPage} de {totalPages || '?'}  </span>
        <button onClick={nextPage} disabled={currentPage === totalPages}>Siguiente</button>
    </div>
    </div>
);
}

export default PokeapiTable;
