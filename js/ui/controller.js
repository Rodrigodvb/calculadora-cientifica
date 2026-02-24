import { calculateExpression } from "../core/engine.js";
import { state } from "./state.js";

const result = document.getElementById("result");
const history = document.getElementById("history");
const buttons = document.querySelectorAll(".btn");

init();
attachButtonEvents();
attachKeyboardEvents();

function init() {
    // Restaurar tema salvo
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light") {
        document.body.classList.add("light");
    }

    // Restaurar modo salvo
    const savedMode = localStorage.getItem("mode");
    if (savedMode) {
        state.mode = savedMode;
        document.querySelector('[data-action="mode"]').textContent = state.mode;
    }

    // Restaurar memória
    const savedMemory = localStorage.getItem("memory");
    if (savedMemory) {
        state.memory = parseFloat(savedMemory);
    }
}

function attachButtonEvents() {
    buttons.forEach(button => {
        button.addEventListener("click", () => {
            const value = button.dataset.value;
            const action = button.dataset.action;
            const func = button.dataset.func;

            if (value) result.value += value;
            if (func) result.value += func + "(";
            if (action) handleAction(action);
        });
    });
}

function attachKeyboardEvents() {
    document.addEventListener("keydown", (e) => {
        if (!isNaN(e.key) || "+-*/.^()".includes(e.key)) {
            result.value += e.key;
        }

        if (e.key === "Enter") {
            handleAction("calculate");
        }

        if (e.key === "Backspace") {
            handleAction("delete");
        }

        if (e.key === "Escape") {
            handleAction("clear");
        }
    });
}

function handleAction(action) {
    switch(action) {

        case "clear":
            result.value = "";
            history.textContent = "";
            break;

        case "delete":
            result.value = result.value.slice(0, -1);
            break;

        case "calculate":
            calculate();
            break;

        case "mode":
            toggleMode();
            break;

        case "memory-add":
            state.memory += parseFloat(result.value) || 0;
            persistMemory();
            break;

        case "memory-sub":
            state.memory -= parseFloat(result.value) || 0;
            persistMemory();
            break;

        case "memory-recall":
            result.value += state.memory;
            break;

        case "theme":
            toggleTheme();
            break;
    }
}

function calculate() {
    try {
        history.textContent = result.value;
        const output = calculateExpression(result.value, state.mode);
        result.value = format(output);
        animate();
    } catch {
        result.value = "Erro";
    }
}

function toggleMode() {
    state.mode = state.mode === "DEG" ? "RAD" : "DEG";
    document.querySelector('[data-action="mode"]').textContent = state.mode;
    localStorage.setItem("mode", state.mode);
}

function toggleTheme() {
    document.body.classList.toggle("light");
    const isLight = document.body.classList.contains("light");
    localStorage.setItem("theme", isLight ? "light" : "dark");
}

function persistMemory() {
    localStorage.setItem("memory", state.memory);
}

function format(num) {
    return Number.isFinite(num) ? parseFloat(num.toFixed(10)) : "Erro";
}

function animate() {
    result.classList.add("updated");
    setTimeout(() => result.classList.remove("updated"), 150);
}