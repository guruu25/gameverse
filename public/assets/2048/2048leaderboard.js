document.addEventListener("DOMContentLoaded", function () {
  const loggedInUserId = getLoggedInUserId();
  const gameId = localStorage.getItem("gameid"); // Retrieve gameid from local storage

  const displayLeaderboardButton = document.getElementById("displayLeaderboardButton");
  const displayRecordsButton = document.getElementById("displayRecordsButton");
  const deleteRecordButton = document.getElementById("deleteRecordButton");

  if (displayLeaderboardButton) {
    displayLeaderboardButton.addEventListener("click", () => {
      displayLeaderboard(gameId, loggedInUserId); // Pass both gameid and userid
    });
  }

  if (displayRecordsButton) {
    displayRecordsButton.addEventListener("click", () => {
      displayRecords(loggedInUserId, gameId); // Pass both gameid and userid
    });
  }

  if (deleteRecordButton) {
    deleteRecordButton.addEventListener("click", () => {
      deleteRecord(loggedInUserId);
    });
  }
});



function displayLeaderboard(gameid, userId) {
  const url = `/api/highscore/leaderboard/${gameid}`;
  fetch(url)
    .then(response => response.json())
    .then(data => {
      console.log(data);
      if (data.success) {
        alert("Leaderboard retrieved successfully.");
        const leaderboardArr = data.result[0];
        const leaderboardContainer = document.getElementById("leaderboardContainer");
        leaderboardContainer.innerHTML = ""; // Clear the existing content

        for (let leaderboard of leaderboardArr) {
          const leaderboardElement = document.createElement("p");
          leaderboardElement.textContent = `User ID: ${leaderboard.userid}, Highscore: ${leaderboard.highscore}`;
          leaderboardContainer.appendChild(leaderboardElement);
        }
      } else {
        handleApiError(data);
      }
    })
    .catch(handleFetchError);
}

function displayRecords(userId, gameId) {
  const url = `/api/highscore/Allhighscore/${userId}/${gameId}`;
  fetch(url)
    .then(response => response.json())
    .then(data => {
      console.log(data);
      if (data.success) {
        alert("Userid, gameid and highscore retrieved successfully.");
        const records = data.result[0];
        const recordContainer = document.getElementById("recordContainer");
        recordContainer.innerHTML = ""; // Clear the existing content

        for (let record of records) {
          const recordElement = document.createElement("p");
          recordElement.textContent = `User ID: ${record.userid}, Game ID: ${record.gameid}, Highscore: ${record.highscore}, Score: ${record.score}`;
          recordContainer.appendChild(recordElement);
        }
      } else {
        handleApiError(data);
      }
    })
    .catch(handleFetchError);
}

function deleteRecord(userId) {
  const url = "/api/highscore/delete";
  fetch(url, {
      method: "DELETE",
      headers: {
          "Content-Type": "application/json",
      },
      body: JSON.stringify({
          userid: userId
      }),
  })
    .then(response => response.json())
    .then(data => {
      console.log(data);
      if (data.success) {
        alert("Score Deleted successfully.");
      } else {
        handleApiError(data);
      }
    })
    .catch(handleFetchError);
}

function getLoggedInUserId() {
  return localStorage.getItem("userid");
}

function handleApiError(data) {
  alert("An error occurred. Please try again.");
  console.error("Error:", data);
  console.log("Error status:", data.status);
  console.log("Error message:", data.message);
}

function handleFetchError(error) {
  alert("An error occurred. Please try again.");
  console.error("Error:", error);
  console.log("Error status:", error.status);
  console.log("Error message:", error.message);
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