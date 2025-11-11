const btn = document.getElementById("changeColor");
const body = document.body;

const colors = ["lightpink", "lightgreen", "lightskyblue", "lightcoral", "lightgoldenrodyellow"];

btn.addEventListener("click", function() {
  const randomIndex = Math.random() * colors.length;
  const color = colors[parseInt(randomIndex)];
  body.style.backgroundColor = color;
});
