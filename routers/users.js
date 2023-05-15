const express = require("express");
const createHttpError = require("http-errors");
//const { NotFoundError, DuplicateEntryError } = require("../models/errors");
const {
    getReceivedFriends,
    getSentReqFriends,
    deleteModule,
    searchByUsername,
    addNewFriends,
} = require("../models/users");
const router = express.Router();

// GET /user/:userid endpoint
router.get("/:userid", function (req, res) {
  var id = req.params.userid;

  getUser(id)
    .then(function (result) {
      res.send(result);
    })
    .catch(function (err) {
      console.log(err);
      res.status(500).send("Some error");
    });
});

// DELETE /user/:userid endpoint
router.delete("/:userid", checkAuth, function (req, res) {
  var userid = req.params.userid;

  deleteUser(userid)
    .then((result) => {
      res.send(result + " record deleted");
    })
    .catch((err) => {
      console.log(err);
      res.status(500).send("Some error");
    });
});

router.put("/:userid", function (req, res) {
  let userid = parseInt(req.params.userid);
  let username = req.body.username;
  let email = req.body.email;
  let password = req.body.password;

  let promises = [];

  if (username !== undefined && email === undefined && password === undefined) {
    promises.push(updateUser(userid, username, null, null));
  } else if (username === undefined && email !== undefined && password === undefined) {
    promises.push(updateUser(userid, null, email, null));
  } else if (username === undefined && email === undefined && password !== undefined) {
    promises.push(updateUser(userid, null, null, password));
  } else if (username !== undefined && email !== undefined && password !== undefined) {
    promises.push(updateUser(userid, username, email, password));
  }

  Promise.all(promises)
    .then(() => {
      res.type("application/json").json({ "success msg": "user updated" });
    })
    .catch((err) => {
      console.log(err);
      res.status(500).json({ error_msg: "Internal server error" });
    });
});

// POST /api/users endpoint
router.post("/", function (req, res) {
  let username = req.body.username;
  let password = req.body.password;
  let email = req.body.email;
  console.log(req.body.username);
  console.log(req.body.password);
  console.log(req.body.email);

  // Check for undefined or null values
  if (
    typeof req.body.username === "undefined" ||
    req.body.username === null ||
    typeof req.body.password === "undefined" ||
    req.body.password === null
  ) {
    res.status(400).json({ error_msg: "missing data" });
  } else {
    if (typeof req.body.username !== "undefined") {
      username = req.body.username;
    }
    if (typeof req.body.password !== "undefined") {
      password = req.body.password;
    }
    if (typeof req.body.email !== "undefined") {
      email = req.body.email;
    }

    addUser(username, password, email)
      .then((result) => {
        res.type("application/json").json(result).status(201);
      })
      .catch((err) => {
        console.log(err);
        res.status(500).json({ error_msg: "Internal server error" });
      });
  }
});

// PUT /users/:userid endpoint
router.put("/:userid", (req, res) => {
  const userid = parseInt(req.params.userid);
  const username = req.body.username;
  const email = req.body.email;
  const password = req.body.password;

  const promises = [];

  if (username !== undefined && email === undefined && password === undefined) {
    promises.push(updateUser(userid, username, null, null));
  } else if (username === undefined && email !== undefined && password === undefined) {
    promises.push(updateUser(userid, null, email, null));
  } else if (username === undefined && email === undefined && password !== undefined) {
    promises.push(updateUser(userid, null, null, password));
  } else if (username !== undefined && email !== undefined && password !== undefined) {
    promises.push(updateUser(userid, username, email, password));
  }

  Promise.all(promises)
    .then(() => {
      res.type("application/json").json({ "success msg": "user updated" });
    })
    .catch((err) => {
      console.log(err);
      res.status(500).json({ error_msg: "Internal server error" });
    });
});


module.exports = router;