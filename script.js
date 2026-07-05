const display = document.getElementById('display');
let currentInput = '0';
let previousInput = null;
let operator = null;

function updateDisplay() {
    display.value = currentInput;
}

function handleNumber(num) {
    if (currentInput === '0' || currentInput === '') {
        currentInput = num;
    } else {
        currentInput += num;
    }
    updateDisplay();
}

function handleDecimal() {
    if (!currentInput.includes('.')) {
        currentInput += '.';
    }
    updateDisplay();
}

function handleOperator(nextOperator) {
    if (previousInput !== null && operator !== null && currentInput !== '') {
        const result = calculate(parseFloat(previousInput), parseFloat(currentInput), operator);
        currentInput = String(result);
        previousInput = result;
        updateDisplay();
    } else {
        previousInput = currentInput;
    }
    operator = nextOperator;
    currentInput = '';
}

function calculate(first, second, op) {
    switch (op) {
        case '+': return first + second;
        case '-': return first - second;
        case '*': return first * second;
        case '/': return second !== 0 ? first / second : 'Error';
        case '%': return first % second;
        default: return second;
    }
}

function handleEquals() {
    if (previousInput !== null && operator !== null && currentInput !== '') {
        const result = calculate(parseFloat(previousInput), parseFloat(currentInput), operator);
        currentInput = String(result);
        previousInput = null;
        operator = null;
        updateDisplay();
    }
}

function clearCalculator() {
    currentInput = '0';
    previousInput = null;
    operator = null;
    updateDisplay();
}

function deleteLast() {
    if (currentInput.length > 1) {
        currentInput = currentInput.slice(0, -1);
    } else {
        currentInput = '0';
    }
    updateDisplay();
}

document.querySelectorAll('.number').forEach(button => {
    button.addEventListener('click', () => handleNumber(button.textContent));
});

document.querySelectorAll('.operator').forEach(button => {
    button.addEventListener('click', () => {
        const text = button.textContent;
        if (text === 'C') {
            clearCalculator();
        } else if (text === '⌫') {
            deleteLast();
        } else if (text === '=') {
            handleEquals();
        } else {
            handleOperator(text);
        }
    });
});

document.addEventListener('keydown', (e) => {
    if (e.key >= '0' && e.key <= '9') handleNumber(e.key);
    else if (e.key === '.') handleDecimal();
    else if (e.key === 'Enter' || e.key === '=') handleEquals();
    else if (e.key === 'Backspace') deleteLast();
    else if (e.key === 'Escape') clearCalculator();
    else if (e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/' || e.key === '%') handleOperator(e.key);
});

updateDisplay();