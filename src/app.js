// Simple calculator module used to demonstrate build and test stages.

function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) {
    throw new Error('Cannot divide by zero');
  }
  return a / b;
}

module.exports = { add, subtract, multiply, divide };

// Run directly: node src/app.js 6 3
if (require.main === module) {
  const [a, b] = process.argv.slice(2).map(Number);
  console.log(`add(${a}, ${b}) = ${add(a, b)}`);
}
