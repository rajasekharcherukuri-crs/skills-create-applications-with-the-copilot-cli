const { add, subtract, multiply, divide } = require('../calculator');

describe('Calculator basic operations', () => {
  test('addition', () => {
    expect(add(1, 2)).toBe(3);
    expect(add(-1, -2)).toBe(-3);
    expect(add(1.5, 2.25)).toBeCloseTo(3.75);
  });

  test('subtraction', () => {
    expect(subtract(5, 3)).toBe(2);
    expect(subtract(-1, -2)).toBe(1);
    expect(subtract(2.5, 1.2)).toBeCloseTo(1.3);
  });

  test('multiplication', () => {
    expect(multiply(3, 4)).toBe(12);
    expect(multiply(-2, 3)).toBe(-6);
    expect(multiply(1.5, 2)).toBeCloseTo(3);
  });

  test('division', () => {
    expect(divide(10, 2)).toBe(5);
    expect(divide(-6, -2)).toBe(3);
    expect(divide(7.5, 2.5)).toBeCloseTo(3);
  });

  test('division by zero throws', () => {
    expect(() => divide(1, 0)).toThrow('Division by zero');
  });
});
