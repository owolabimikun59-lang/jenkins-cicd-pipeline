const test = require('node:test');
const assert = require('node:assert');
const { add, subtract, multiply, divide } = require('../src/app');

test('add returns the sum', () => {
  assert.strictEqual(add(2, 3), 5);
});

test('subtract returns the difference', () => {
  assert.strictEqual(subtract(5, 3), 2);
});

test('multiply returns the product', () => {
  assert.strictEqual(multiply(4, 3), 12);
});

test('divide returns the quotient', () => {
  assert.strictEqual(divide(10, 2), 5);
});

test('divide by zero throws an error', () => {
  assert.throws(() => divide(1, 0), /Cannot divide by zero/);
});
