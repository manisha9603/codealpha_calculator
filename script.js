
let output = document.getElementById("output");

function insert(num) {
    output.textContent += num;
}

function clearScreen() {
    output.textContent = "";
}

function deleteLast() {
    output.textContent = output.textContent.slice(0, -1);
}

function calculate() {
    try {
        let result = eval(output.textContent.replace("×", "*").replace("÷", "/"));
        output.textContent = result;
    } catch {
        output.textContent = "Error";
    }
}
