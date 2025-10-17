const boxRed = document.getElementById("red");
const boxBlue = document.getElementById("blue");
const boxGreen = document.getElementById("green");
const boxYellow = document.getElementById("yellow");

function onclickClrChang1() {
    boxRed.style.backgroundColor = "red";
    boxRed.style.color = "white";
}
function onclickClrChang2() {
    boxBlue.style.backgroundColor = "blue";
    boxBlue.style.color = "white";
}
function onclickClrChang3() {
    boxGreen.style.backgroundColor = "green";
    boxGreen.style.color = "white";
}
function onclickClrChang4() {
    boxYellow.style.backgroundColor = "yellow";
    boxYellow.style.color = "black";
}

const nameInput = document.getElementById("nameInput");
  const greetBtn = document.getElementById("greetBtn");
  const greeting = document.getElementById("greeting");

  greetBtn.addEventListener("click", function() {
    const name = nameInput.value;
    if (name.trim() === "") {
      greeting.textContent = "Please enter your name!";
    } else {
      greeting.textContent = `Hello, ${name}! 👋`;
    }
  });

