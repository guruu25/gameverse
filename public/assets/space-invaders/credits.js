document.addEventListener("DOMContentLoaded", function () {
    const loginForm = document.querySelector(".login-form");
    loginForm.addEventListener("submit", function (event) {
      event.preventDefault(); // Prevent form submission
  
      // Update the user's credits in the database
      const credits = 100; // Replace with the actual amount of credits
      updateCreditsInDatabase(credits)
        .then(() => {
          // Redirect to index.html
          window.location.href = "../pages/index.html";
        })
        .catch((error) => {
          console.error("Failed to update credits in the database:", error);
          alert("An error occurred while updating credits. Please try again.");
        });
    });
  });
  
  // Function to update the user's credits in the database
  const updateCreditsInDatabase = async (credits) => {
    // Replace with your actual API call to update the user's credits in the database
    // Make a POST or PATCH request as per your API design
    const response = await fetch("/api/update-credits", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ credits }),
    });
    const data = await response.json();
    if (data.success) {
      console.log("Credits updated successfully!");
    } else {
      throw new Error("Failed to update credits in the database.");
    }
  };
  