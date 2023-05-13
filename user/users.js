var db = require("./databaseConfig.js");
var userDB = {
  // getUser function
getUser: function (userid, callback) {
    var conn = db.getConnection();
    conn.connect(function (err) {
      if (err) {
        console.log(err);
        return callback(err, null);
      } else {
        console.log("Connected!");
        var sql = "SELECT * FROM user WHERE userid = ?";
        conn.query(sql, [userid], function (err, result) {
          conn.end();
          if (err) {
            console.log(err);
            return callback(err, null);
          } else {
            if (result.length == 0) {
              return callback(new Error('User not found'), null);
            } else {
              return callback(null, result[0]);
            }
          }
        });
      }
    });
  },


  addUser: function (username, email, password, callback) {
    // Check for undefined or null values
    if (
      (typeof username === "undefined" || username === null) ||
      (typeof password === "undefined" || password === null)
    ) {
      return callback({ error_msg: "missing data" }, null);
    }
  
    // Check if email is valid
    if (email && !validator.isEmail(email)) {
      return callback({ error_msg: "invalid email" }, null);
    }
  
    var conn = db.getConnection();
    conn.connect(function (err) {
      if (err) {
        console.log(err);
        return callback(err, null);
      } else {
        console.log("Connected!");
  
        var sql = "INSERT INTO user(username, email, password) VALUES (?, ?, ?)";
  
        conn.query(sql, [username, email, password], function (err, result) {
          conn.end();
  
          if (err) {
            console.log(err);
            return callback(err, null);
          } else {
            console.log(result.affectedRows);
            return callback(null, result.affectedRows);
          }
        });
      }
    });
  },
  

  deleteUser: function (userid, callback) {
    var conn = db.getConnection();
    conn.connect(function (err) {
      if (err) {
        console.log(err);
        return callback(err, null);
      } else {
        console.log("Connected!");

        var sql = "Delete from user where userid=?";

        conn.query(sql, [userid], function (err, result) {
          conn.end();

          if (err) {
            console.log(err);
            return callback(err, null);
          } else {
            return callback(null, result.affectedRows);
          }
        });
      }
    });
  },

  updateUser: function (userid, username, email, password, callback) {
    var conn = db.getConnection();
    conn.connect(function (err) {
      if (err) {
        console.log(err);
        return callback(err, null);
      } else {
        console.log("Connected!");
  
        var sql = "UPDATE user SET ";
        var params = [];
  
        if (username !== null) {
          sql += "username=?, ";
          params.push(username);
        }
  
        if (email !== null) {
          sql += "email=?, ";
          params.push(email);
        }
  
        if (password !== null) {
          sql += "password=?, ";
          params.push(password);
        }
  
        // remove trailing comma and space
        sql = sql.slice(0, -2);
  
        sql += " WHERE userid=?";
        params.push(userid);
  
        conn.query(sql, params, function (err, result) {
          conn.end();
  
          if (err) {
            console.log(err);
            return callback(err, null);
          } else {
            return callback(null, result);
          }
        });
      }
    });
  }
};

modules.exports = userDB;
