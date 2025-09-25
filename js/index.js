let display = document.getElementById("display");
let buttons = document.querySelectorAll(".buttons button");

buttons.forEach(button => {
  button.addEventListener("click", (event) => {
    let value = event.target.textContent;

    switch (value) {
      case "C": 
        clearDisplay();
        break;

      case "⌫": 
        deleteLast();
        break;

      case "=": 
        calculateResult();
        break;

      default:
        appendValue(value);
    }
  });
});

function appendValue(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = "";
}

function deleteLast() {
  display.value = display.value.slice(0, -1);
}

function calculateResult() {
  try {
    display.value = math.evaluate(
      display.value
        .replace(/×/g, "*")
        .replace(/÷/g, "/")
    );
  } catch (error) {
    display.value = "Error";
  }
}
