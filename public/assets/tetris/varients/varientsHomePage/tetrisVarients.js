// Wait for the DOM to fully load
document.addEventListener("DOMContentLoaded", function () {

    var startButton = document.getElementById("Challenge-button");
    startButton.addEventListener("click", function () {
        window.location.href = "../challenges/tetrisChallenge.html"
    });
    var challengeButton = document.getElementById("Puzzle-button");
    challengeButton.addEventListener("click", function () {
        window.location.href = "../puzzles/tetrisPuzzles.html"
    });
    var settingsButton = document.getElementById("Info-button");
    settingsButton.addEventListener("click", function () {
        window.location.href = "../info/varientsInfomation.html"
    });

  });