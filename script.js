let firstNumber = "";
let secondNumber = "";
let operator = null;
let shouldReset = false;

const display = document.getElementById("display");

// Basic operations
function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b) {
  if (b === 0) return "Error";
  return a / b;
}

// Operate
function operate(op, a, b) {
  a = Number(a);
  b = Number(b);

  switch (op) {
    case "+": return add(a, b);
    case "-": return subtract(a, b);
    case "*": return multiply(a, b);
    case "/": return divide(a, b);
  }
}

// Append number
function appendNumber(num) {
  if (shouldReset) {
    display.textContent = "";
    shouldReset = false;
  }

  if (display.textContent === "0") {
    display.textContent = num;
  } else {
    display.textContent += num;
  }
}

// Set operator
function setOperator(op) {
  if (operator !== null) calculate();

  firstNumber = display.textContent;
  operator = op;
  shouldReset = true;
}

// Calculate
function calculate() {
  if (operator === null || shouldReset) return;

  secondNumber = display.textContent;

  let result = operate(operator, firstNumber, secondNumber);

  display.textContent = Math.round(result * 1000) / 1000;

  operator = null;
}