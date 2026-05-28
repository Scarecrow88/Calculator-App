let factorA, factorB, operation;
document.addEventListener ('DOMContentLoaded', () => {
    const oneButton = document.getElementById ('one');
    const twoButton = document.getElementById ('two');
    const threeButton = document.getElementById ('three');
    const fourButton = document.getElementById ('four');
    const fiveButton = document.getElementById ('five');
    const sixButton = document.getElementById ('six');
    const sevenButton = document.getElementById ('seven');
    const eightButton = document.getElementById ('eight');
    const nineButton = document.getElementById ('nine');
    const zeroButton = document.getElementById ('zero');
    const additionButton = document.getElementById ('addition');
    const subtractionButton = document.getElementById ('subtraction');
    const multiplicationButton = document.getElementById ('multiplication');
    const divisionButton = document.getElementById ('division');
    const equalButton = document.getElementById ('equal');
    const resetButton = document.getElementById ('reset');
    const resultContent = document.getElementById ('calcresult');
    function appendDigit (digit) {
        const current = resultContent.textContent.trim ();
        if (current.length >= 8) return;
        resultContent.textContent = resultContent.textContent + digit;
    }
    oneButton.addEventListener ('click', () => appendDigit ('1'));
    twoButton.addEventListener ('click', () => appendDigit ('2'));
    threeButton.addEventListener ('click', () => appendDigit ('3'));
    fourButton.addEventListener ('click', () => appendDigit ('4'));
    fiveButton.addEventListener ('click', () => appendDigit ('5'));
    sixButton.addEventListener ('click', () => appendDigit ('6'));
    sevenButton.addEventListener ('click', () => appendDigit ('7'));
    eightButton.addEventListener ('click', () => appendDigit ('8'));
    nineButton.addEventListener ('click', () => appendDigit ('9'));
    zeroButton.addEventListener ('click', () => appendDigit ('0'));
    resetButton.addEventListener ('click', () => resetTool ());
    additionButton.addEventListener ('click', () => {
        factorA = resultContent.textContent;
        operation = '+';
        cleanTool ();
    });
    subtractionButton.addEventListener ('click', () => {
        factorA = resultContent.textContent;
        operation = '-';
        cleanTool ();
    });
    multiplicationButton.addEventListener ('click', () => {
        factorA = resultContent.textContent;
        operation = '*';
        cleanTool ();
    });
    divisionButton.addEventListener ('click', () => {
        factorA = resultContent.textContent;
        operation = '/';
        cleanTool ();
    });
    equalButton.addEventListener ('click', () => {
        factorB = resultContent.textContent;
        resolveTool ();
    });
    function cleanTool () {
        resultContent.textContent = ' ';
    }
    function resetTool () {
        resultContent.textContent = ' ';
        factorA = 0;
        factorB = 0;
        operation = '';
    }
    function resolveTool () {
        let result = 0;
        switch (operation) {
            case '+': 
                result = parseFloat (factorA) + parseFloat (factorB); 
                break;
            case '-': 
                result = parseFloat (factorA) - parseFloat (factorB); 
                break;
            case '*': 
                result = parseFloat (factorA) * parseFloat (factorB); 
                break;
            case '/': 
            result = parseFloat (factorA) / parseFloat (factorB); 
            break;
        }
        resetTool ();
        resultContent.textContent = result;
    }
});