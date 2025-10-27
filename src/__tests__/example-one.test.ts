import { add } from '../utils';

describe('Example One Test Suite', () => {
  test('should add two numbers', () => {
    expect(add(2, 3)).toBe(5);
  });

  test('should add negative numbers', () => {
    expect(add(-2, -3)).toBe(-5);
  });

  test('should add zero', () => {
    expect(add(5, 0)).toBe(5);
  });
});

