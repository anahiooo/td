const url = import.meta.env.VITE_API_URL;

fetch(`${url}/article`)

export function getPokemon(limit = 151, offset = 0) {
  const endpoint = url.endsWith("/pokemon") ? url : `${url}/pokemon`;

  return fetch(`${endpoint}?limit=${limit}&offset=${offset}`).then((response) => {
    if (!response.ok) {
      throw new Error(` HTTP error ${response.status}`);
    }
    return response.json();
  });
}

export function getPokemonByIdOrName(idOrName) {
  const endpoint = url.endsWith("/pokemon") ? url : `${url}/pokemon`;

  return fetch(`${endpoint}/${encodeURIComponent(String(idOrName).toLowerCase())}`)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP error ${response.status}`);
      }
      return response.json();
    });
}

export default url;
