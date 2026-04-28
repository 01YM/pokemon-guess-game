import {
  normalizeGuess,
  isCorrectGuess,
  createPokemonClue,
  calculateScore,
} from './pokemonUtils';

describe('pokemon utility functions', () => {
  test('normalizes a guess by trimming spaces and making it lowercase', () => {
    expect(normalizeGuess('  Pikachu  ')).toBe('pikachu');
  });

  test('checks that the guess is correct even if casing is different', () => {
    expect(isCorrectGuess('PIKACHU', 'pikachu')).toBe(true);
  });

  test('checks that the guess is wrong when the name does not match', () => {
    expect(isCorrectGuess('charmander', 'pikachu')).toBe(false);
  });

  test('creates a clue from pokemon type', () => {
    const pokemon = {
      name: 'pikachu',
      type: 'electric',
    };

    expect(createPokemonClue(pokemon)).toBe('This Pokémon is type electric');
  });

  test('gives 100 points for guessing on the first attempt', () => {
    expect(calculateScore(1)).toBe(100);
  });

  test('gives 70 points for guessing on the second attempt', () => {
    expect(calculateScore(2)).toBe(70);
  });

  test('gives 40 points for guessing on the third attempt', () => {
    expect(calculateScore(3)).toBe(40);
  });

  test('gives 10 points after more than three attempts', () => {
    expect(calculateScore(5)).toBe(10);
  });
});