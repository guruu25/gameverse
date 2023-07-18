// Function to navigate to the game page
function goToGamePage() {
    window.location.href = "2048.html";
  }
  
  // Function to navigate to the leaderboard page
  function goToLeaderboardPage() {
    window.location.href = "leaderboard.html";
  }
  
  // Function to navigate back to the index.html (homepage)
  function goToHomePage() {
    window.location.href = "index.html";
  }
  
  // Function to handle the logout action
  function logout() {
    // Clear the userid from local storage or perform any other logout actions
    localStorage.removeItem("userid");

    // Redirect to the login page or any other desired location
    window.location.href = "../../pages/login.html";
  }
  