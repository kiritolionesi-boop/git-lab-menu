const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function displayMenu() {
  console.log('\n--- КОНСОЛЬНОЕ МЕНЮ ---');
  console.log('1. Ввести два числа');
  console.log('2. Выполнить сложение');
  console.log('3. Выполнить вычитание');
  console.log('4. Выполнить деление');
  console.log('5. Возвести число в степень');
}

displayMenu();


function division(a, b) {
  return b !== 0 ? a / b : 'Ошибка: на ноль делить нельзя';
}


function subtraction(a, b) {
  return a - b;
}


function addition(a, b) {
  return a + b;
}


let firstNum = 0, secondNum = 0;
function enterNumbers(a, b) {
  firstNum = a;
  secondNum = b;
}


function power(a, b) {
  return Math.pow(a, b);
}



