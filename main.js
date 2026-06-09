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
    return "Error: Can't divide by 0!";
  }
  return a / b;
}

function operate(operator, a, b) {
  switch (operator) {
    case '+':
      return add(a, b);
    case '-':
      return subtract(a, b);
    case '*':
      return multiply(a, b);
    case '/':
      return divide(a, b);
    default:
      return null;
  }
}

let firstNumber = '';
let secondNumber = '';
let currentOperator = null;
let shouldResetDisplay = false;

const display = document.getElementById('display');
const buttons = document.querySelectorAll('button');

buttons.forEach(button => {
  button.addEventListener('click', () => handleInput(button.textContent));
});

function handleInput(input) {
  if (!isNaN(input) || input === '.') {
    appendNumber(input);
  } else if (['+', '-', '*', '/'].includes(input)) {
    chooseOperator(input);
  } else if (input === '=') {
    evaluate();
  } else if (input === 'C') {
    clear();
  } else if (input === '⌫') {
    backspace();
  }
}

function appendNumber(number) {
  if (shouldResetDisplay) {
    display.textContent = '';
    shouldResetDisplay = false;
  }
  if (number === '.' && display.textContent.includes('.')) return;
  display.textContent += number;
}

function chooseOperator(operator) {
  if (currentOperator !== null) evaluate();
  firstNumber = display.textContent;
  currentOperator = operator;
  shouldResetDisplay = true;
}

function evaluate() {
  if (currentOperator === null) return;
  secondNumber = display.textContent;
  const result = operate(currentOperator, parseFloat(firstNumber), parseFloat(secondNumber));
  display.textContent = roundResult(result);
  currentOperator = null;
  shouldResetDisplay = true;
}

function roundResult(number) {
  return typeof number === 'number' ? Math.round(number * 1000) / 1000 : number;
}

function clear() {
  display.textContent = '0';
  firstNumber = '';
  secondNumber = '';
  currentOperator = null;
  shouldResetDisplay = false;
}

function backspace() {
  display.textContent = display.textContent.slice(0, -1) || '0';
}

window.addEventListener('keydown', (e) => {
  if (!isNaN(e.key) || e.key === '.') {
    appendNumber(e.key);
  } else if (['+', '-', '*', '/'].includes(e.key)) {
    chooseOperator(e.key);
  } else if (e.key === 'Enter') {
    evaluate();
  } else if (e.key === 'Backspace') {
    backspace();
  } else if (e.key === 'Escape') {
    clear();
  }
});
