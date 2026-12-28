const balloon = document.getElementById("balloon");
const colors = ["red", "green", "blue"];
let size = 200;
let color = 0;

function update() {
  balloon.style.width = size + "px";
  balloon.style.height = size + "px";
  balloon.style.backgroundColor = colors[color];
}

balloon.addEventListener("click", function () {
  size += 10;
  if (size > 420) {
    size = 200; // explode
  }
  color = (color + 1) % 3;
  update();
});

balloon.addEventListener("mouseleave", function () {
  size = Math.max(200, size - 5);
  color = (color + 2) % 3; // reverse order
  update();
});
