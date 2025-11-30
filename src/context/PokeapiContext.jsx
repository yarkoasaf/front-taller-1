// src/context/PokeapiContext.jsx
import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from 'react';
import {
  getPokemonPage,
  getPokemonByNameOrId,
} from '../services/pokeapiService';

// 1) Creamos el contexto (el "canal" donde se compartirá la info)
const PokeapiContext = createContext(null);

// 2) Componente Provider: envuelve a tu app y maneja el estado global
export function PokeapiProvider({ children }) {
  // ---- ESTADO GLOBAL ----
  const [pokemons, setPokemons] = useState([]); // lista actual (10 en 10), pero ahora con detalle
  const [selectedPokemon, setSelectedPokemon] = useState(null); // detalle del seleccionado

  const [offset, setOffset] = useState(0); // desde qué índice estoy (0, 10, 20...)
  const limit = 10; // tamaño de página fijo
  const [count, setCount] = useState(0); // total de pokémon (1328)

  const [loading, setLoading] = useState(false); // para spinners en la UI
  const [error, setError] = useState(null); // mensaje de error global

  // ---- FUNCIONES PRINCIPALES ----

  /**
   * Carga una página de pokémon desde la API usando la capa de servicio.
   * newOffset indica desde dónde (0, 10, 20, ...).
   *
   * 1) Llama a getPokemonPage para obtener name + url.
   * 2) Para cada name llama a getPokemonByNameOrId(name) para obtener el detalle.
   * 3) Guarda en pokemons la lista de 10 pokémon detallados.
   */
  const loadPage = useCallback(
    async (newOffset = 0) => {
      setLoading(true);
      setError(null);

      try {
        // 1) Lista básica (name + url)
        const data = await getPokemonPage(newOffset, limit);
        const basicList = data.results; // [{ name, url }, ...]

        setCount(data.count);
        setOffset(newOffset);

        // 2) Lista detallada (id, sprites, types, stats, etc.)
        const detailedList = await Promise.all(
          basicList.map((p) => getPokemonByNameOrId(p.name))
        );

        // 3) Guardamos la lista detallada en el estado global
        setPokemons(detailedList);

        // Al cambiar de página, deseleccionamos
        setSelectedPokemon(null);
      } catch (err) {
        console.error(err);
        setError(err.message || 'Error al cargar Pokémon');
      } finally {
        setLoading(false);
      }
    },
    [limit]
  );

  /**
   * Carga la primera página al montar el Provider.
   * Esto se ejecuta una vez, cuando tu app arranca.
   */
  useEffect(() => {
    loadPage(0);
  }, [loadPage]);

  /**
   * Ir a la página siguiente.
   * No construye la URL, solo calcula el nuevo offset y llama a loadPage.
   */
  const nextPage = () => {
    const newOffset = offset + limit;
    if (newOffset >= count) return; // opcional: evitar pasarse del total
    loadPage(newOffset);
  };

  /**
   * Ir a la página anterior.
   */
  const prevPage = () => {
    if (offset === 0) return;
    const newOffset = Math.max(offset - limit, 0);
    loadPage(newOffset);
  };

  /**
   * Seleccionar un Pokémon para ver sus detalles.
   * Como pokemons ya tiene el detalle completo, NO volvemos a llamar a la API.
   * Simplemente guardamos el objeto que viene desde la tabla.
   */
  const selectPokemon = (pokemon) => {
    setSelectedPokemon(pokemon || null);
  };

  // Para comodidad, calculamos página actual y total de páginas
  const currentPage = Math.floor(offset / limit) + 1;
  const totalPages = count > 0 ? Math.ceil(count / limit) : 0;

  // ---- VALORES QUE EXPONE EL CONTEXTO ----
  const value = {
    // datos
    pokemons,
    selectedPokemon,
    loading,
    error,

    // paginación
    offset,
    limit,
    count,
    currentPage,
    totalPages,

    // acciones
    loadPage,
    nextPage,
    prevPage,
    selectPokemon,
  };

  // 3) Devolvemos el Provider, envolviendo a los children
  return (
    <PokeapiContext.Provider value={value}>
      {children}
    </PokeapiContext.Provider>
  );
}

// 4) Custom hook para consumir el contexto más fácil en los componentes
export function usePokemon() {
  const ctx = useContext(PokeapiContext);
  if (!ctx) {
    throw new Error('usePokemon debe usarse dentro de PokeapiProvider');
  }
  return ctx;
}
