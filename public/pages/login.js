// Logging into the application
// document.addEventListener("DOMContentLoaded", function () {
//   const loginForm = document.querySelector(".login-form");
//   loginForm.addEventListener("submit", function (event) {
//     event.preventDefault(); // Prevent form submission

//     const usernameInput = document.getElementById("username");
//     const passwordInput = document.getElementById("password");
//     const username = usernameInput.value;
//     const password = passwordInput.value;

//     // Send request to validate credentials
//     fetch("/api/login", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({ username, password }),
//     })
//       .then((response) => response.json())
//       .then((data) => {
//         if (data.success) {
//           window.location.href = "../pages/index.html"; // Redirect to index.html
//         } else {
//           alert("Username and password not found. Please try again.");
//         }
//       })
//       .catch((error) => {
//         console.error("Error:", error);
//       });
//   });
// });

// Registering a new user
document.addEventListener("DOMContentLoaded", function () {
  const registerForm = document.querySelector(".register-form");
  console.log(registerForm);
  registerForm.addEventListener("submit", function (event) {
    event.preventDefault(); // Prevent form submission

    const usernameInput = document.getElementById("Username");
    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("psw");
    const repeatPasswordInput = document.getElementById("psw-repeat");
    const username = usernameInput;
    console.log(username);
    const email = emailInput;
    const password = passwordInput;
    const repeatPassword = repeatPasswordInput;

    // // Validate input fields
    // if (password !== repeatPassword) {
    //   alert("Passwords do not match. Please try again.");
    //   return;
    // }

    // Send request to create a new user
    fetch("/api/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, email, password }),
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.success) {
          alert("User created successfully. Please log in."); // Display success message
          window.location.href = "../pages/login.html"; // Redirect to login.html
        } else {
          alert("Failed to create user. Please try again."); // Display error message
        }
      })
      .catch((error) => {
        console.error("Error:", error);
      });
  });
});

// //Delete user
// document.addEventListener("DOMContentLoaded", function () {
//   const deleteBtn = document.querySelector(".delete-button");
//   deleteBtn.addEventListener("submit", function (event) {
//     event.preventDefault(); // Prevent form submission

//     const usernameInput = document.getElementById("username");
//     const emailInput = document.getElementById("email");
//     const passwordInput = document.getElementById("password");
//     const repeatPasswordInput = document.getElementById("repeat-password");
//     const deleteBtn = document.getElementById("delete-btn"); // Add this line to get the delete button
//     const username = usernameInput.value;
//     const email = emailInput.value;
//     const password = passwordInput.value;
//     const repeatPassword = repeatPasswordInput.value;

//     // Validate input fields
//     if (password !== repeatPassword) {
//       alert("Passwords do not match. Please try again.");
//       return;
//     }

//     // Send request to create or delete a new user based on delete button click
//     if (deleteBtn.checked) {
//       // Delete user information
//       fetch("/api/delete", {
//         method: "DELETE",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({ username, email, password }),
//       })
//         .then((response) => response.json())
//         .then((data) => {
//           if (data.success) {
//             alert("User information deleted successfully."); // Display success message
//             // Optionally, you can redirect the user to another page or perform any other action
//           } else {
//             alert("Failed to delete user information. Please try again."); // Display error message
//           }
//         })
//         .catch((error) => {
//           console.error("Error:", error);
//         });
//     } else {
//       // Create new user
//       fetch("/api/register", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({ username, email, password }),
//       })
//         .then((response) => response.json())
//         .then((data) => {
//           if (data.success) {
//             alert("User created successfully. Please log in."); // Display success message
//             window.location.href = "../pages/login.html"; // Redirect to login.html
//           } else {
//             alert("Failed to create user. Please try again."); // Display error message
//           }
//         })
//         .catch((error) => {
//           console.error("Error:", error);
//         });
//     }
//   });
// });

// //Update user
// document.addEventListener("DOMContentLoaded", function () {
//   const registerForm = document.querySelector(".register-form");
//   registerForm.addEventListener("submit", function (event) {
//     event.preventDefault(); // Prevent form submission

//     const usernameInput = document.getElementById("username");
//     const emailInput = document.getElementById("email");
//     const passwordInput = document.getElementById("password");
//     const repeatPasswordInput = document.getElementById("repeat-password");
//     const username = usernameInput.value;
//     const email = emailInput.value;
//     const password = passwordInput.value;
//     const repeatPassword = repeatPasswordInput.value;

//     // Validate input fields
//     if (password !== repeatPassword) {
//       alert("Passwords do not match. Please try again.");
//       return;
//     }

//     // Send request to update the user profile
//     fetch("/api/users", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({ username, email, password }),
//     })
//       .then((response) => response.json())
//       .then((data) => {
//         if (data.success) {
//           alert("Profile updated successfully."); // Display success message
//           // Perform any additional actions or redirects as needed
//         } else {
//           alert("Failed to update profile. Please try again."); // Display error message
//         }
//       })
//       .catch((error) => {
//         console.error("Error:", error);
//       });
//   });
// });
