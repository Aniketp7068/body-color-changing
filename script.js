const button = document.querySelectorAll(".button");
const body = document.querySelector("body");
const text = document.createElement("p");
text.textContent = "Hello";
button.forEach((btn) => {
  btn.addEventListener("click", function (e) {
    if (e.target.id === "grey") {
      body.style.backgroundColor = e.target.id;
      body.style.color = "white";
    } else if (e.target.id === "white") {
      body.style.backgroundColor = e.target.id;
      body.style.color = "black";
    } else if (e.target.id === "blue") {
      body.style.backgroundColor = e.target.id;
    } else if (e.target.id === "orange") {
      body.style.backgroundColor = e.target.id;
    } else if (e.target.id === "purple") {
      body.style.backgroundColor = e.target.id;
    } else if (e.target.id === "yellow") {
      body.style.backgroundColor = e.target.id;
    }
    if (e.target.id === "yellow") {
      body.appendChild(text);
    } else {
      body.removeChild(text);
    }
  });
});
