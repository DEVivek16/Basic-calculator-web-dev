function calculate(operation) {
    const num1Input = document.getElementById('num1').value;
    const num2Input = document.getElementById('num2').value;
    const resultDisplay = document.getElementById('result');
    const errorDisplay = document.getElementById('error');

    errorDisplay.textContent = '';
    resultDisplay.classList.remove('animate-result');

    if (num1Input.trim() === '' || num2Input.trim() === '') {
        errorDisplay.textContent = 'Error: Please enter values in both fields.';
        resultDisplay.textContent = '--';
        return;
    }


    const num1 = parseFloat(num1Input);
    const num2 = parseFloat(num2Input);


    if (isNaN(num1) || isNaN(num2)) {
        errorDisplay.textContent = 'Error: Inputs must be valid numbers.';
        resultDisplay.textContent = '--';
        return;
    }

    let result = 0;


    switch (operation) {
        case '+':
            result = num1 + num2;
            break;
        case '-':
            result = num1 - num2;
            break;
        case '*':
            result = num1 * num2;
            break;
        case '/':
        
            if (num2 === 0) {
                errorDisplay.textContent = 'Error: Division by zero is not allowed.';
                resultDisplay.textContent = '--';
                return;
            }
            result = num1 / num2;
            break;
        default:
            errorDisplay.textContent = 'Error: Invalid operation.';
            return;
    }


    setTimeout(() => {
        resultDisplay.textContent = Math.round(result * 10000) / 10000; 
        resultDisplay.classList.add('animate-result');
    }, 10);
}