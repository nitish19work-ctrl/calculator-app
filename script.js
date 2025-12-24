const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        const value = btn.dataset.value;
        const action = btn.dataset.action;

        if (value) {
            display.value += value;
        }

        if (action === "clear") {
            display.value = "";
        }

        if (action === "delete") {
            display.value = display.value.slice(0, -1);
        }

        if (action === "calculate") {
            try {
                display.value = Function("return " + display.value)();
            } catch {
                display.value = "Error";
            }
        }
    });
});

/* Keyboard Support */
document.addEventListener("keydown", (e) => {
    if ("0123456789+-*/.".includes(e.key)) {
        display.value += e.key;
    }
    if (e.key === "Enter") {
        try {
            display.value = Function("return " + display.value)();
        } catch {
            display.value = "Error";
        }
    }
    if (e.key === "Backspace") {
        display.value = display.value.slice(0, -1);
    }
    if (e.key === "Escape") {
        display.value = "";
    }
});
