const display = document.getElementById("display");
const history = document.getElementById("history");

function append(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = "";
  history.innerText = "";
}

function backspace() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  try {
    const expression = display.value;
    const result = eval(expression);
    history.innerText = expression + " =";
    display.value = result;
  } catch {
    display.value = "Error";
  }
}

// Keyboard se bhi chalega
document.addEventListener("keydown", function(e) {
  if ("0123456789+-*/.%".includes(e.key)) append(e.key);
  if (e.key === "Enter") calculate();
  if (e.key === "Backspace") backspace();
  if (e.key === "Escape") clearDisplay();
});