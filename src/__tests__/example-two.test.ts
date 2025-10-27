import { multiply } from '../utils';

describe('Example Two Test Suite', () => {
  test('should multiply two numbers', () => {
    expect(multiply(2, 3)).toBe(6);
  });

  test('should multiply negative numbers', () => {
    expect(multiply(-2, -3)).toBe(6);
  });

  test('should multiply by zero', () => {
    expect(multiply(5, 0)).toBe(0);
  });
});

