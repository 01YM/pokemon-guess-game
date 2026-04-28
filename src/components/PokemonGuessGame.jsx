import React from 'react';
import { useState } from 'react';
import { fetchPokemon } from '../api/pokemonApi';

function PokemonGuessGame() {
  const [pokemon, setPokemon] = useState(null);
  const [guess, setGuess] = useState('');
  const [message, setMessage] = useState('');

  async function handleStartGame() {
    const result = await fetchPokemon();
    setPokemon(result);
    setGuess('');
    setMessage('');
  }

  function handleGuess() {
    if (!pokemon) return;

    if (guess.toLowerCase() === pokemon.name.toLowerCase()) {
      setMessage('Correct! You guessed the Pokémon!');
    } else {
      setMessage('Wrong guess. Try again!');
    }
  }

  return (
    <div>
      <h1>Pokemon Guess Game</h1>

      <button onClick={handleStartGame}>Start Game</button>

      {pokemon && (
        <div>
          <p>Clue: This Pokémon is type {pokemon.type}</p>

          <input
            placeholder="Enter Pokémon name"
            value={guess}
            onChange={(event) => setGuess(event.target.value)}
          />

          <button onClick={handleGuess}>Guess</button>

          <p>{message}</p>
        </div>
      )}
    </div>
  );
}

export default PokemonGuessGame;