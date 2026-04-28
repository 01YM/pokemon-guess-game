export async function fetchPokemon() {
  const response = await fetch('https://pokeapi.co/api/v2/pokemon/pikachu');
  const data = await response.json();

  return {
    name: data.name,
    type: data.types[0].type.name,
  };
}