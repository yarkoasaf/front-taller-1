const localKey = 'lecturas';

const createLectura = (lectura) => {
    let lista = [];
    const data = localStorage.getItem(localKey);
    if (data != null) {
        lista = JSON.parse(data);
    }
    lista = [...lista, lectura];
    localStorage.setItem(localKey, JSON.stringify(lista));
}

const getLecturas = () => {
    const data = localStorage.getItem(localKey);
    if (data != null) {
        return JSON.parse(data);
    }
    return [];
}

const removeLectura = (lectura)=>{
    const lecturas = getLecturas();
    const lista = lecturas.filter(l=> l.fecha != lectura.fecha)
    localStorage.setItem(localKey, JSON.stringify(lista));
}

export { createLectura, getLecturas, removeLectura };