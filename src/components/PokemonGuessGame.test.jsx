import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import PokemonGuessGame from './PokemonGuessGame';
import { fetchPokemon } from '../api/pokemonApi';

jest.mock('../api/pokemonApi');

test('fetches pokemon and shows correct guess message', async () => {
  fetchPokemon.mockResolvedValue({
    name: 'pikachu',
    type: 'electric',
  });

  render(<PokemonGuessGame />);

  fireEvent.click(screen.getByText('Start Game'));

  expect(await screen.findByText('Clue: This Pokémon is type electric')).toBeInTheDocument();

  fireEvent.change(screen.getByPlaceholderText('Enter Pokémon name'), {
    target: { value: 'pikachu' },
  });

  fireEvent.click(screen.getByText('Guess'));

  expect(screen.getByText('Correct! You guessed the Pokémon!')).toBeInTheDocument();
  expect(fetchPokemon).toHaveBeenCalledTimes(1);
});