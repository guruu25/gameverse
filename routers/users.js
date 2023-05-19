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


// // POST /api/login endpoint
// router.get("/api/login", function (req, res) {
//   const { username, password } = req.body;

//   // Validate the user's credentials against the database
//   getUserInfo(username)
//     .then((user) => {
//       if (user.password === password) {
//         // Credentials are valid
//         res.json({ success: true });
//       } else {
//         // Invalid credentials
//         res.json({ success: false });
//       }
//     })
//     .catch((error) => {
//       console.error("Error:", error);
//       res.status(500).json({ success: false, error: "Internal server error" });
//     });
// });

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

// POST /api/users endpoint
router.post("/", function (req, res) {
  let username = req.query.username; 
  let password = req.query.password;
  let email = req.query.email;
  console.log(req.query.username);
  console.log(req.query.password);
  console.log(req.query.email);

  // Check for undefined or null values
  if (
    typeof req.query.username === undefined ||
    req.query.username === null ||
    typeof req.query.password === undefined ||
    req.query.password === null ||
    typeof req.query.email === undefined ||
    req.query.email === null
  ) {
    res.status(400).json({ error_msg: "Missing data" });
  } else {
    // validates the user input, ensuring data integrity and security, before proceeding with user registration
    if (!isValidEmail(req.query.email)) {
      res.status(400).json({ error_msg: "Invalid email format" });
      return;
    }
    if (!isValidPassword(req.query.password)) {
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

// // PUT updateUser endpoint
// router.put("/api/update", function (req, res) {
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
