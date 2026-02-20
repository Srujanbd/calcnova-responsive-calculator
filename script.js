const display = document.getElementById("display");
const history = document.getElementById("history");

let expression = "";

function append(value) {
    const operators = "+-*/%";

    // Prevent multiple operators
    if (operators.includes(value)) {
        if (expression === "") return;

        let lastChar = expression.slice(-1);

        if (operators.includes(lastChar)) {
            expression = expression.slice(0, -1);
        }
    }

    expression += value;
    display.value = expression;
}

function clearDisplay() {
    expression = "";
    display.value = "";
    history.innerText = "";
}

function deleteLast() {
    expression = expression.slice(0, -1);
    display.value = expression;
}

function calculate() {
    try {
        let result = eval(expression);

        display.value = expression + " = " + result;
        history.innerText = "";
        expression = result.toString();

    } catch {
        display.value = "Error";
        expression = "";
    }
}

// Keyboard Support
document.addEventListener("keydown", function(event) {
    if (!isNaN(event.key) || "+-*/.%()".includes(event.key)) {
        append(event.key);
    } else if (event.key === "Enter") {
        calculate();
    } else if (event.key === "Backspace") {
        deleteLast();
    } else if (event.key === "Escape") {
        clearDisplay();
    }
});