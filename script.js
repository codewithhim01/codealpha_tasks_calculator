let display = document.getElementById("display");
let buttons = document.querySelectorAll("button");
let history = document.getElementById("history");

buttons.forEach(button => {
  button.addEventListener("click", () => {
    let value = button.innerText;

    if (value === "C") {
      display.value = "";
    } 
    else if (value === "AC") {
        display.value = "";
    }
    else if (value === "=") {
      display.value = eval(display.value);
    } 
    else {
      display.value += value;
    }
  });
});
buttons.forEach(button => {
  button.addEventListener("click", () => {
    let value = button.innerText;
    if (value === "AC"){
        history.value = "";
    }
    else if (value === "C"){
        history.value = history.value;
    }
    else if (value === "="){
        history.value += "=" + display.value;
    }
    else {
        history.value = display.value;
    }
  });
});
