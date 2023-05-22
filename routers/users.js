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

// isValidEmail fucntion
function isValidEmail(email) {
  // Regular expression pattern for email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}


// /api/login endpoint
router.get("/userid", function (req, res) {


  const { username, password } = req.body;

  // Validate the user's credentials against the database
  getUserInfo(username)
    .then((user) => {
      if (user.password === password) {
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

// // DELETE user endpoint
// router.delete("/:userid", function (req, res) {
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

//Registering user endpoint
router.post("/", function (req, res) {
  let username = req.body.username;
  let password = req.body.password;
  let email = req.body.email;
  console.log(req.body.username);
  console.log(req.body.password);
  console.log(req.body.email);

  // Check for undefined or null values
  if (
    typeof req.body.username === undefined ||
    req.body.username === null ||
    typeof req.body.password === undefined ||
    req.body.password === null ||
    typeof req.body.email === undefined ||
    req.body.email === null
  ) {
    res.status(400).json({ error_msg: "Missing data" });
  } else {
    // validates the user input, ensuring data integrity and security, before proceeding with user registration
    if (!isValidEmail(req.body.email)) {
      res.status(400).json({ error_msg: "Invalid email format" });
      return;
    }
    if (!isValidPassword(req.body.password)) {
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

// // UPDATE user profile
// router.put("/:userid", function (req, res) {
//   let userid = parseInt(req.params.userid);
//   let username = req.body.username;
//   let email = req.body.email;
//   let password = req.body.password;

//   let promises = [];

//   if (username !== undefined && email === undefined && password === undefined) {
//     promises.push(updateUserInfo(userid, username, null, null));
//   } else if (
//     username === undefined &&
//     email !== undefined &&
//     password === undefined
//   ) {
//     promises.push(updateUserInfo(userid, null, email, null));
//   } else if (
//     username === undefined &&
//     email === undefined &&
//     password !== undefined
//   ) {
//     promises.push(updateUserInfo(userid, null, null, password));
//   } else if (
//     username !== undefined &&
//     email !== undefined &&
//     password !== undefined
//   ) {
//     promises.push(updateUserInfo(userid, username, email, password));
//   }

//   Promise.all(promises)
//     .then(() => {
//       res
//         .type("application/json")
//         .json({ success_msg: "User updated successfully" });
//     })
//     .catch((err) => {
//       console.log(err);
//       res.status(500).json({ error_msg: "Internal server error" });
//     });
// });

module.exports = router;
