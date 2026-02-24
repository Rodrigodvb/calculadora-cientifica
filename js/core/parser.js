const precedence = {
    "+": 1,
    "-": 1,
    "*": 2,
    "/": 2,
    "^": 3,
    "!": 4
};

const functions = ["sin", "cos", "tan", "log", "ln", "sqrt"];

export function toPostfix(tokens) {
    const output = [];
    const stack = [];

    tokens.forEach(token => {
        if (!isNaN(token)) {
            output.push(token);
        }
        else if (functions.includes(token)) {
            stack.push(token);
        }
        else if (token === "(") {
            stack.push(token);
        }
        else if (token === ")") {
            while (stack.length && stack[stack.length - 1] !== "(") {
                output.push(stack.pop());
            }
            stack.pop();
        }
        else {
            while (
                stack.length &&
                precedence[stack[stack.length - 1]] >= precedence[token]
            ) {
                output.push(stack.pop());
            }
            stack.push(token);
        }
    });

    return [...output, ...stack.reverse()];
}