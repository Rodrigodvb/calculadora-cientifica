export function evaluatePostfix(postfix, mode) {
    const stack = [];

    postfix.forEach(token => {
        if (!isNaN(token)) {
            stack.push(parseFloat(token));
        }
        else if (token === "pi") {
            stack.push(Math.PI);
        }
        else if (token === "e") {
            stack.push(Math.E);
        }
        else if (token === "!") {
            const n = stack.pop();
            stack.push(factorial(n));
        }
        else if (["sin","cos","tan","log","ln","sqrt"].includes(token)) {
            let value = stack.pop();
            if (mode === "DEG") value *= Math.PI / 180;
            stack.push(applyFunction(token, value));
        }
        else {
            const b = stack.pop();
            const a = stack.pop();
            stack.push(applyOperator(token, a, b));
        }
    });

    return stack[0];
}

function applyOperator(op, a, b) {
    switch(op) {
        case "+": return a + b;
        case "-": return a - b;
        case "*": return a * b;
        case "/":
            if (b === 0) throw new Error("Divisão por zero");
            return a / b;
        case "^": return Math.pow(a, b);
    }
}

function applyFunction(func, value) {
    switch(func) {
        case "sin": return Math.sin(value);
        case "cos": return Math.cos(value);
        case "tan": return Math.tan(value);
        case "log": return Math.log10(value);
        case "ln": return Math.log(value);
        case "sqrt":
            if (value < 0) throw new Error("Raiz negativa");
            return Math.sqrt(value);
    }
}

function factorial(n) {
    if (n < 0 || !Number.isInteger(n)) {
        throw new Error("Fatorial inválido");
    }
    return n <= 1 ? 1 : n * factorial(n - 1);
}