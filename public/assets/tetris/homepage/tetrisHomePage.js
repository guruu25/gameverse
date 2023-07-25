// Wait for the DOM to fully load
document.addEventListener("DOMContentLoaded", function () {

    var startButton = document.getElementById("Start-button");
    startButton.addEventListener("click", function () {
        window.location.href = "../game/tetris.html"
    });
    var challengeButton = document.getElementById("Variants-button");
    challengeButton.addEventListener("click", function () {
        window.location.href = "../variants/tetrisVariants.html"
    });
    var settingsButton = document.getElementById("Settings-button");
    settingsButton.addEventListener("click", function () {
        window.location.href = "../settings/tetrisSettings.html"
    });

  });