function getUnitSymbol(unit) {
    switch (unit) {
        case 'C':
            return '°C';
        case 'F':
            return '°F';
        case 'K':
            return 'K'; 
        default:
            return '';
    }
}

function convert() {
    const tempInput = document.getElementById('temperature');
    const fromUnit = document.getElementById('fromUnit').value;
    const toUnit = document.getElementById('toUnit').value;
    const resultElement = document.getElementById('result');

    const value = parseFloat(tempInput.value);

    if (isNaN(value)) {
        resultElement.textContent = "Please enter a valid temperature value.";
        return;
    }

    let resultValue;
    let tempInC;
    
    switch (fromUnit) {
        case 'C':
            tempInC = value;
            break;
        case 'F':
            tempInC = (value - 32) * (5 / 9);
            break;
        case 'K':
            tempInC = value - 273.15;
            break;
        default:
            resultElement.textContent = "Conversion error: Invalid 'From Unit'."; 
            return;
    }

    switch (toUnit) {
        case 'C':
            resultValue = tempInC;
            break;
        case 'F':
            resultValue = (tempInC * (9 / 5)) + 32;
            break;
        case 'K':
            resultValue = tempInC + 273.15;
            break;
        default:
            resultElement.textContent = "Conversion error: Invalid 'To Unit'.";
            return;
    }
    
    const toSymbol = getUnitSymbol(toUnit);
    
    resultElement.innerHTML = `${resultValue.toFixed(2)}${toSymbol}`;
}