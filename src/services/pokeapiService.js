// URL base de la PokeAPI
const BASE_URL = 'https://pokeapi.co/api/v2';

/**
 * Función auxiliar para manejar respuestas HTTP:
 * - Si no es OK, lanza un Error con mensaje.
 * - Si es OK, devuelve response.json().
 */
async function handleResponse(response, errorMessage = 'Error al consumir la API') {
    if (!response.ok) {
        throw new Error(`${errorMessage} (status: ${response.status})`);
    }
    return response.json();
}

/**
 * Obtiene una "página" de Pokémon desde /pokemon.
 *
 * @param {number} offset - Desplazamiento (0, 10, 20, ...).
 * @param {number} limit  - Cantidad de Pokémon por página (por defecto 10).
 *
 * Devuelve exactamente lo que entrega la PokeAPI:
 *   {
 *     count: number,
 *     next: string | null,
 *     previous: string | null,
 *     results: [{ name, url }, ...]  // sólo nombre + URL de detalle
 *   }
 *
 * La lógica de “sumar 10 al offset”, “ir a la siguiente página”, etc.
 * NO va aquí, va en el Provider o en el componente.
 */
export async function getPokemonPage(offset = 0, limit = 10) {
    const url = `${BASE_URL}/pokemon?offset=${offset}&limit=${limit}`;

    const response = await fetch(url);
    const data = await handleResponse(response, 'Error al obtener la lista de Pokémon');

  // data.count     → total de Pokémon
  // data.next      → URL de la siguiente página (o null)
  // data.previous  → URL de la página anterior (o null)
  // data.results   → array de { name, url }
    return data;
}

/**
 * Obtiene el detalle de un Pokémon por nombre o id.
 *
 * Ejemplos:
 *   getPokemonByNameOrId('bulbasaur')
 *   getPokemonByNameOrId(1)
 *
 * Devuelve un objeto con todos los datos del Pokémon:
 * id, sprites, tipos, stats, etc.
 */
export async function getPokemonByNameOrId(nameOrId) {
    const value = String(nameOrId).toLowerCase();
    const url = `${BASE_URL}/pokemon/${value}`;

    const response = await fetch(url);
    const data = await handleResponse(response, `Pokémon "${value}" no encontrado`);

    return data;
}
