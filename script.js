const themeButton = document.getElementById("themeButton");

const lightLevel = document.getElementById("lightLevel");
const lightValue = document.getElementById("lightValue");

const delayTime = document.getElementById("delayTime");
const delayValue = document.getElementById("delayValue");

// Switch Light Mode and Dark Mode

themeButton.addEventListener("click", function () {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    themeButton.textContent = "Switch to Light Mode";
  } else {
    themeButton.textContent = "Switch to Dark Mode";
  }
});

// Update Ambient Light Value

lightLevel.addEventListener("input", function () {
  lightValue.textContent = lightLevel.value;
});

// Update Delay Time

delayTime.addEventListener("input", function () {
  delayValue.textContent = delayTime.value + "s";
});
