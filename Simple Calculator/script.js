// This function runs when any operation button is clicked
function calculate(operation) {
  // Get the values typed in the input boxes
  var a = parseFloat(document.getElementById("num1").value);
  var b = parseFloat(document.getElementById("num2").value);
  var result;

  // Check that both inputs are numbers
  if (isNaN(a) || isNaN(b)) {
    document.getElementById("result").innerText = "Please enter both numbers";
    return;
  }

  if (operation === "add") {
    result = a + b;
  } else if (operation === "subtract") {
    result = a - b;
  } else if (operation === "multiply") {
    result = a * b;
  } else if (operation === "divide") {
    if (b === 0) {
      document.getElementById("result").innerText = "Cannot divide by zero";
      return;
    }
    result = a / b;
  }

  // Show the result on the page
  document.getElementById("result").innerText = "Result: " + result;
}
