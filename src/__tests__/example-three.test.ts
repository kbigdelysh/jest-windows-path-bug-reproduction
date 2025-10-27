import { subtract } from '../utils';

describe('Example Three Test Suite', () => {
  test('should subtract two numbers', () => {
    expect(subtract(5, 3)).toBe(2);
  });

  test('should subtract negative numbers', () => {
    expect(subtract(-2, -3)).toBe(1);
  });

  test('should subtract zero', () => {
    expect(subtract(5, 0)).toBe(5);
  });
});

