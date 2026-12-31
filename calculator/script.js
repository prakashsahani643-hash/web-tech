const form = document.querySelector("form");
const first = document.getElementById("first");
const second = document.getElementById("second");
const result = document.getElementById("result");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const a = first.valueAsNumber;
    const b = second.valueAsNumber;
    const operator = document.getElementById("operator").value;
    let answer;

    switch (operator) {
        case "+":
            answer = a + b;
            break;
        case "-":
            answer = a - b;
            break;
        case "*":
            answer = a * b;
            break;
        case "/":
            if (b === 0) {
                result.textContent = "Cannot divide by zero.";
                return;
            }
            answer = a / b;
            break;
    }

    if (Number.isFinite(answer)) {
        result.textContent = Number(answer.toPrecision(12));
    } else {
        result.textContent = "Try smaller numbers.";
    }
});

function clearResult() {
    result.textContent = "—";
}

form.addEventListener("input", clearResult);
form.addEventListener("reset", clearResult);
