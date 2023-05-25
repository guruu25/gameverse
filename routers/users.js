const express = require("express");
const createHttpError = require("http-errors");
const {
  getUserInfo,
  updateUserInfo,
  deleteUserInfo,
  addNewUser,
} = require("../models/users");
const bodyParser = require("body-parser");
const router = express.Router();

router.use(bodyParser.json());


// POST /api/login endpoint
<<<<<<< HEAD
router.post("/api/login", function (req, res) {
=======
router.post("/:userid", function (req, res) {
>>>>>>> d9b53bfface5218719db3a61dd486c6436a08e82
  const { username, password } = req.body;

  // Validate the user's credentials against the database
  getUserInfo(username)
    .then((user) => {
      if (user.password === password) {
<<<<<<< HEAD
=======
        localStorage.setItem("userid", user.userid);
>>>>>>> d9b53bfface5218719db3a61dd486c6436a08e82
        console.log("Valid user. Logging in.")
        // Credentials are valid
        res.json({ success: true });
      } else {
        // Invalid credentials
        res.json({ success: false });
      }
    })
    .catch((error) => {
      console.error("Error:", error);
      res.status(500).json({ success: false, error: "Internal server error" });
    });
});

// // DELETE /user/delete endpoint
// router.delete("/api/delete", function (req, res) {
//   var userid = req.params.userid;

//   deleteUserInfo(userid)
//     .then(() => {
//       res
//         .status(200)
//         .json({ success: true, message: "User deleted successfully" });
//     })
//     .catch((err) => {
//       if (err instanceof NotFoundError) {
//         res.status(404).json({ success: false, message: "User not found" });
//       } else {
//         console.log(err);
//         res
//           .status(500)
//           .json({ success: false, message: "Error deleting user" });
//       }
//     });
// });

function isValidEmail(email) {
  // Regular expression pattern for email validation
  // Returns true if email is valid
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function isValidPassword(password) {
  // Regular expression pattern for password validation
  // Returns true if password is valid
  const passwordRegex = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{4,}$/;
  return passwordRegex.test(password);
}

// POST /api/users endpoint
<<<<<<< HEAD
router.post("/api/register", function (req, res) {
  const username = req.body.username; 
=======
router.post("/", function (req, res) {
  const username = req.body.username;
>>>>>>> d9b53bfface5218719db3a61dd486c6436a08e82
  const password = req.body.password;
  const email = req.body.email;
  console.log(req.body);

  // Check for undefined or null values
  if (
    typeof username === undefined ||
<<<<<<< HEAD
      username === null ||
    typeof password === undefined ||
      password === null ||
    typeof email === undefined ||
      email === null
  ) {
    res.status(400).json({ error_msg: "Missing data" });
  } else {
    
=======
    username === null ||
    typeof password === undefined ||
    password === null ||
    typeof email === undefined ||
    email === null
  ) {
    res.status(400).json({ error_msg: "Missing data" });
  } else {

>>>>>>> d9b53bfface5218719db3a61dd486c6436a08e82
    // validates the user input, ensuring data integrity and security, before proceeding with user registration
    if (!isValidEmail(email)) {
      res.status(400).json({ error_msg: "Invalid email format" });
      return;
    }
    if (!isValidPassword(password)) {
      res.status(400).json({ error_msg: "Invalid password format" });
      return;
    }

    // If all validation checks pass, proceed with user registration
    addNewUser(username, password, email)
      .then((result) => {
        res
          .status(201)
          .json({ success: true, message: "User created successfully" });
      })
      .catch((err) => {
        console.log(err);
        res.status(500).json({ error_msg: "Internal server error" });
      });
  }
});

// PUT updateUser endpoint
router.put("/api/update", function (req, res) {
  let userid = parseInt(req.params.userid);
  let username = req.body.username;
  let email = req.body.email;
  let password = req.body.password;

  let promises = [];

  if (username !== undefined && email === undefined && password === undefined) {
    promises.push(updateUserInfo(userid, username, null, null));
  } else if (
    username === undefined &&
    email !== undefined &&
    password === undefined
  ) {
    promises.push(updateUserInfo(userid, null, email, null));
  } else if (
    username === undefined &&
    email === undefined &&
    password !== undefined
  ) {
    promises.push(updateUserInfo(userid, null, null, password));
  } else if (
    username !== undefined &&
    email !== undefined &&
    password !== undefined
  ) {
    promises.push(updateUserInfo(userid, username, email, password));
  }

  Promise.all(promises)
    .then(() => {
      res
        .type("application/json")
        .json({ success_msg: "User updated successfully" });
    })
    .catch((err) => {
      console.log(err);
      res.status(500).json({ error_msg: "Internal server error" });
    });
});

module.exports = router;
