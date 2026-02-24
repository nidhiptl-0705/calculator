const display = document.getElementById("display");

function appendValue(val) {
  const lastChar = display.value.slice(-1);
  const operators = ['+', '-', '*', '/', '%'];
  
  // Prevent multiple operators in a row
  if (operators.includes(val) && operators.includes(lastChar)) {
    display.value = display.value.slice(0, -1) + val;
    return;
  }
  
  display.value += val;
}

function clearDisplay() {
  display.value = '';
}

function deleteLast() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  try {
    // Sanitize input: replace visual operators with math ones if necessary
    let expression = display.value
      .replace(/×/g, '*')
      .replace(/÷/g, '/')
      .replace(/−/g, '-');
      
    if (!expression) return;
    
    // Evaluate the expression
    const result = new Function('return ' + expression)();
    
    // Format result (handle long decimals)
    if (Number.isFinite(result)) {
      display.value = Number.isInteger(result) ? result : parseFloat(result.toFixed(8));
    } else {
      display.value = "Error";
    }
  } catch (e) {
    display.value = "Error";
  }
}

// Keyboard Support
document.addEventListener('keydown', (event) => {
  const key = event.key;
  
  if (/[0-9]/.test(key)) {
    appendValue(key);
  } else if (key === '+' || key === '-' || key === '*' || key === '/' || key === '%') {
    appendValue(key);
  } else if (key === 'Enter' || key === '=') {
    event.preventDefault();
    calculate();
  } else if (key === 'Backspace') {
    deleteLast();
  } else if (key === 'Escape') {
    clearDisplay();
  } else if (key === '.') {
    appendValue('.');
  }
});
