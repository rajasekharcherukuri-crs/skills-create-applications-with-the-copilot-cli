#!/usr/bin/env node
// Calculator CLI - supports: add (+), subtract (-), multiply (*), divide (/)
const args = process.argv.slice(2);
if (args.length !== 3) {
  console.error('Usage: calc <add|sub|mul|div|+|-|*|/> <num1> <num2>');
  process.exit(2);
}
const [op, aStr, bStr] = args;
const a = Number(aStr);
const b = Number(bStr);
if (Number.isNaN(a) || Number.isNaN(b)) {
  console.error('Both operands must be numbers.');
  process.exit(3);
}
let res;
switch (op) {
  case 'add':
  case '+':
    res = a + b;
    break;
  case 'sub':
  case '-':
    res = a - b;
    break;
  case 'mul':
  case '*':
    res = a * b;
    break;
  case 'div':
  case '/':
    if (b === 0) { console.error('Division by zero'); process.exit(4); }
    res = a / b;
    break;
  default:
    console.error('Unsupported operation. Use add/sub/mul/div or + - * /.');
    process.exit(5);
}
console.log(res);
