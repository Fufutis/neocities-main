document.addEventListener("DOMContentLoaded", function () {
  const images = [
    "bout to give the greatest tea.jpg",
    "cinnaBOOTS.jpg",
    "computin.jpg",
    "devious.png",
    "dream.jpg",
    "fennec.jpg",
    "jojoplanning.jpg",
    "kittyD:.jpg",
    "laiku.jpg",
    "letsalllovelain.PNG",
    "meflie.jpg",
    "miku2.jpg",
    "mikuuu.jpg",
    "moomoos.jpg",
    "Possum.jpg",
    "PRESENTDAY.gif",
    "PressentDAY.gif",
    "RobloxFot.png",
    "robox.PNG",
    "scared.png",
    "Screenshot_20240723_201019_Instagram.jpg",
    "seal-wave-loopedborderless.gif",
    "To Be Edited.png",
    "us.jpg",
    "us2.jpg",
    "us3.jpg",
    "usascats.webp",
    "whitekitty.jpg"
  ];

  const spawnBtn = document.getElementById("spawn-img-btn");
  const autoBtn = document.getElementById("auto-spawn-btn");

  const spawnedImages = [];        // keep track of all created <img>
  const MAX_IMAGES = 300;           // tweak this number to taste

  function spawnRandomImage() {
    const randomSrc = images[Math.floor(Math.random() * images.length)];

    const img = document.createElement("img");
    img.src = randomSrc;
    img.classList.add("random-img");

    const x = Math.random() * (window.innerWidth - 150);
    const y = Math.random() * (window.innerHeight - 150);

    img.style.left = x + "px";
    img.style.top = y + "px";

    document.body.appendChild(img);

    // keep track in our list
    spawnedImages.push(img);

    // if too many images, remove the oldest one
    if (spawnedImages.length > MAX_IMAGES) {
      const oldest = spawnedImages.shift(); // first-added image
      if (oldest && oldest.parentNode) {
        oldest.parentNode.removeChild(oldest);
      }
    }
  }

  if (spawnBtn) {
    spawnBtn.addEventListener("click", spawnRandomImage);
  }

  // auto spam using same function
  if (autoBtn && spawnBtn) {
    let autoInterval = null;

    autoBtn.addEventListener("click", () => {
      if (autoInterval) {
        clearInterval(autoInterval);
        autoInterval = null;
        autoBtn.textContent = "Auto Spawn";
        return;
      }

      autoBtn.textContent = "Stop Auto";
      autoInterval = setInterval(spawnRandomImage, 80); // tweak speed here
    });
  }
});
