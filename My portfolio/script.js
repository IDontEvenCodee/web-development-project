// Show a message when the button is clicked
var button = document.getElementById("msgBtn");
var message = document.getElementById("message");

button.addEventListener("click", function () {
  message.innerText = "Welcome to my portfolio! Thanks for visiting.";
});
