import { useState } from "react";
import '../css/calculatorContent.css';
const MAX_DIGITS = 7;
export default function Calculator() {
    const [display, setDisplay] = useState ("");
    const [factorA, setFactorA] = useState (null);
    const [operation, setOperation] = useState ("");
    const [justResolved, setJustResolved] = useState (false);
    function appendDigit (digit) {
        if (justResolved) {
            setDisplay (digit);
            setJustResolved (false);
            return;
        }
        if (display.trim ().length >= MAX_DIGITS) return;
        setDisplay ((prev) => prev + digit);
    }
    function handleOperation (op) {
        setFactorA (display || "0");
        setOperation (op);
        setDisplay ("");
        setJustResolved (false);
    }
    function handleEqual () {
        if (factorA === null || operation === "") return;
        const a = parseFloat (factorA);
        const b = parseFloat (display || "0");
        let result = 0;
        switch (operation) {
            case "+": result = a + b; break;
            case "-": result = a - b; break;
            case "*": result = a * b; break;
            case "/": result = b !== 0 ? a / b : "Error"; break;
        }
        setDisplay (String (result));
        setFactorA (null);
        setOperation ("");
        setJustResolved (true);
    }
    function handleReset () {
        setDisplay ("");
        setFactorA (null);
        setOperation ("");
        setJustResolved (false);
    }
    return (
        <main>
            <table className="calcback">
                <tbody>
                    <tr>
                        <td colSpan="4">
                            <span id="calcresult">{display || "0"}</span>
                        </td>
                    </tr>
                    <tr>
                        <td><button id="seven" onClick={() => appendDigit ("7")}>7</button></td>
                        <td><button id="eight" onClick={() => appendDigit ("8")}>8</button></td>
                        <td><button id="nine" onClick={() => appendDigit ("9")}>9</button></td>
                        <td><button id="division" onClick={() => handleOperation ("/")}>/</button></td>
                    </tr>
                    <tr>
                        <td><button id="four" onClick={() => appendDigit ("4")}>4</button></td>
                        <td><button id="five" onClick={() => appendDigit ("5")}>5</button></td>
                        <td><button id="six" onClick={() => appendDigit ("6")}>6</button></td>
                        <td><button id="multiplication" onClick={() => handleOperation ("*")}>*</button></td>
                    </tr>
                    <tr>
                        <td><button id="one" onClick={() => appendDigit ("1")}>1</button></td>
                        <td><button id="two" onClick={() => appendDigit ("2")}>2</button></td>
                        <td><button id="three" onClick={() => appendDigit ("3")}>3</button></td>
                        <td><button id="subtraction" onClick={() => handleOperation ("-")}>-</button></td>
                    </tr>
                    <tr>
                        <td><button id="reset" onClick={handleReset}>c</button></td>
                        <td><button id="zero" onClick={() => appendDigit ("0")}>0</button></td>
                        <td><button id="equal" onClick={handleEqual}>=</button></td>
                        <td><button id="addition" onClick={() => handleOperation ("+")}>+</button></td>
                    </tr>
                </tbody>
            </table>
        </main>
    );
}