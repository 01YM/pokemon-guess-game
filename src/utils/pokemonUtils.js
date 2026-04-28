export function normalizeGuess(guess) {
  return guess.trim().toLowerCase();
}

export function isCorrectGuess(guess, pokemonName) {
  return normalizeGuess(guess) === normalizeGuess(pokemonName);
}

export function createPokemonClue(pokemon) {
  return `This Pokémon is type ${pokemon.type}`;
}

export function calculateScore(attempts) {
  if (attempts === 1) return 100;
  if (attempts === 2) return 70;
  if (attempts === 3) return 40;
  return 10;
}