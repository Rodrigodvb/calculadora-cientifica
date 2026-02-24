import { tokenize } from "./tokenizer.js";
import { toPostfix } from "./parser.js";
import { evaluatePostfix } from "./evaluator.js";

export function calculateExpression(expression, mode) {
    const tokens = tokenize(expression);
    const postfix = toPostfix(tokens);
    return evaluatePostfix(postfix, mode);
}