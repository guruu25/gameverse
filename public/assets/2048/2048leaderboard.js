document.addEventListener("DOMContentLoaded", function () {
  // Perform the display leaderboard operation
  displayLeaderboard();

  // Perform the display personal score operation
  displayPersonalScore();

  // Add event listener to the delete score button
  const deleteScoreButton = document.getElementById("deleteScore");
  deleteScoreButton.addEventListener("click", deletePersonalScore);
});

function displayLeaderboard() {
  // Make the API request to retrieve the leaderboard records
  fetch("/api/2048records/leaderboard")
    .then((response) => response.json())
    .then((leaderboard) => {
      const leaderboardContainer = document.getElementById("leaderboard");
      leaderboardContainer.innerHTML = ""; // Clear the existing content

      leaderboard.forEach((entry, index) => {
        const leaderboardElement = document.createElement("p");
        leaderboardElement.textContent = `${index + 1}. User ID: ${entry.userid}, Highscore: ${entry.highscore}`;
        leaderboardContainer.appendChild(leaderboardElement);
      });
    })
    .catch((error) => {
      console.error("Error fetching leaderboard:", error);
    });
}

function displayPersonalScore() {
  // Get the user ID from storage
  const userid = localStorage.getItem("userid");

  // Make the API request to retrieve the personal score
  fetch(`/api/2048records/personal-score/${userid}`)
    .then((response) => response.json())
    .then((personalScore) => {
      const personalScoreContainer = document.getElementById("personalScore");
      personalScoreContainer.innerHTML = ""; // Clear the existing content

      const personalScoreElement = document.createElement("p");
      personalScoreElement.textContent = `User ID: ${personalScore.userid}, Highscore: ${personalScore.highscore}`;
      personalScoreContainer.appendChild(personalScoreElement);
    })
    .catch((error) => {
      console.error("Error fetching personal score:", error);
    });
}

function deletePersonalScore() {
  // Get the user ID from storage
  const userid = localStorage.getItem("userid");

  // Make the API request to delete the personal score
  fetch(`/api/2048records/delete-score/${userid}`, {
    method: "DELETE",
  })
    .then((response) => response.json())
    .then((data) => {
      if (data.success) {
        alert("Score deleted successfully.");
        // Refresh the personal score display
        displayPersonalScore();
      } else {
        alert("Failed to delete score. Please try again.");
        console.error("Error:", data);
      }
    })
    .catch((error) => {
      console.error("Error deleting score:", error);
    });
}


function goToHomepage() {
  // Replace this with the actual URL of your 2048 home page
  window.location.href = "2048home.html";
}

function goToGame() {
  // Replace this with the actual URL of your 2048 game page
  window.location.href = "2048.html";
}
function goToSettingsPage() {
  window.location.href = "../../pages/settings.html";
}