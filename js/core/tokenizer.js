export function tokenize(expression) {
    return expression
        .replace(/π/g, "pi")
        .replace(/×/g, "*")
        .replace(/÷/g, "/")
        .match(/sin|cos|tan|log|ln|sqrt|pi|e|\d+(\.\d+)?|\+|\-|\*|\/|\^|\(|\)|!/g);
}