var express = require("express");
var app = express();
var user = require("../model/user.js");

app.get("/user/:userid", function (req, res) {
  var id = req.params.userid;

  user.getUser(id, function (err, result) {
    if (err) {
      console.log(err);
      res.status(500).send("Some error");
    } else {
      res.send(result);
    }
  });
});



// Define the middleware function to check authorization
function checkAuth(req, res, next) {
    // Check if the user is authenticated
    if (req.isAuthenticated()) {
      // If authenticated, call the next middleware function
      return next();
    }
  
    // If not authenticated, redirect the user to the login page
    res.redirect('/login');
  }
  
  // Use the middleware function to protect the delete endpoint
  app.delete("/user/:userid", checkAuth, function (req, res) {
    var userid = req.params.userid;
  
    user.deleteUser(userid, function (err, result) {
      if (!err) {
        res.send(result + " record deleted");
      } else {
        console.log(err);
  
        res.status(500).send("Some error");
      }
    });
  });

  
app.post("/api/users", function (req, res) {
    let username = req.body.username;
    let password = req.body.password;
    let email = req.body.email;
    console.log(req.body.username);
    console.log(req.body.password);
    console.log(req.body.email);
  
    // Check for undefined or null values
    if (
      (typeof req.body.username === "undefined" || req.body.username === null) ||
      (typeof req.body.password === "undefined" || req.body.password === null)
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
  
      actor.addActor(username, password, email, (err, result) => {
        if (!err) {
          res.type("application/json").json(result).status(201);
        } else {
          console.log(err);
          res.status(500).json({ error_msg: "Internal server error" });
        }
      });
    }
  });
  


app.put("/users/:userid", function (req, res) {
    let userid = parseInt(req.params.userid);
    let username = req.body.username;
    let email = req.body.email;
    let password = req.body.password;
  
    if (username !== undefined && email === undefined && password === undefined) {
      // only updating username
      user.updateUser(userid, username, null, null, (err, result) => {
        if (!err) {
          if (result.affectedRows == 0) {
            res.status(204).json({ message: "No record of userid found" });
          } else {
            res
              .type("application/json")
              .json({ "success msg": "username updated" });
          }
        } else {
          console.log(err);
          res.status(500).json({ error_msg: "Internal server error" });
        }
      });
    } else if (username === undefined && email !== undefined && password === undefined) {
      // only updating email
      user.updateUser(userid, null, email, null, (err, result) => {
        if (!err) {
          if (result.affectedRows == 0) {
            res.status(204).json({ message: "No record of userid found" });
          } else {
            res
              .type("application/json")
              .json({ "success msg": "email updated" });
          }
        } else {
          console.log(err);
          res.status(500).json({ error_msg: "Internal server error" });
        }
      });
    } else if (username === undefined && email === undefined && password !== undefined) {
      // only updating password
      user.updateUser(userid, null, null, password, (err, result) => {
        if (!err) {
          if (result.affectedRows == 0) {
            res.status(204).json({ message: "No record of userid found" });
          } else {
            res
              .type("application/json")
              .json({ "success msg": "password updated" });
          }
        } else {
          console.log(err);
          res.status(500).json({ error_msg: "Internal server error" });
        }
      });
    } else if (username !== undefined && email !== undefined && password !== undefined) {
      // updating all three attributes
      user.updateUser(userid, username, email, password, (err, result) => {
        if (!err) {
          if (result.affectedRows == 0) {
            res.status(204).json({ message: "No record of userid found" });
          } else {
            res
              .type("application/json")
              .json({ "success msg": "record updated" });
          }
        } else {
          console.log(err);
          res.status(500).json({ error_msg: "Internal server error" });
        }
      });
    } else {
      res.status(400).json({ error_msg: "missing data" });
    }
  });
  
module.exports = app;
