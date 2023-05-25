// Update user
document.addEventListener("DOMContentLoaded", function () {
  const registerForm = document.querySelector(".register-form");
  registerForm.addEventListener("submit", function (event) {
    event.preventDefault(); // Prevent form submission

    const usernameInput = document.getElementById("username");
    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");
    const repeatPasswordInput = document.getElementById("repeat-password");

    // Assigning the value
    const username = usernameInput.value;
    const email = emailInput.value;
    const password = passwordInput.value;
    const repeatPassword = repeatPasswordInput.value;

    // Validate input fields
    if (password !== repeatPassword) {
      alert("Passwords do not match. Please try again.");
      return;
    }

    // Send request to update the user profile
    fetch("/api/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, email, password }),
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.success) {
          alert("Profile updated successfully."); // Display success message
          // Perform any additional actions or redirects as needed
        } else {
          alert("Failed to update profile. Please try again."); // Display error message
        }
      })
      .catch((error) => {
        console.error("Error:", error);
      });
  });
<<<<<<< HEAD
});
=======
});
>>>>>>> d9b53bfface5218719db3a61dd486c6436a08e82
