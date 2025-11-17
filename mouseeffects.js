document.addEventListener("DOMContentLoaded", function () {
  let lastX = 0;
  let lastY = 0;
  let lastTime = 0;

  document.addEventListener("mousemove", (e) => {
    const now = performance.now();

    // limit spawns
    if (now - lastTime < 10 && Math.hypot(e.clientX - lastX, e.clientY - lastY) < 5) {
      return;
    }

    lastTime = now;
    lastX = e.clientX;
    lastY = e.clientY;

    // type of spawns(copies this part no clue if trial sparkle is a library or custom)
    const pixel = document.createElement("div");
    pixel.classList.add("trail-sparkle");

    pixel.style.left = e.clientX + "px";
    pixel.style.top = e.clientY + "px";

    //color variation
    const colors = ["#6acdd4", "#61ac99ff", "#00ffbfff", "#0e8fdfff", "#ff66cc"];
    pixel.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];

    document.body.appendChild(pixel);

    // once it finishes they get removed
    pixel.addEventListener("animationend", () => {
      pixel.remove();
    });
  });
});
