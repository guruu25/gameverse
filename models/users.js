const { pool } = require("./databaseConnection");
const {
  NotFoundError,
  DuplicateEntryError,
  SqlLiteErrorCodes,
} = require("./errors");

// getUserInfo function
module.exports.getUserInfo = function getUserInfo(userid) {
  return pool
    .query("SELECT * FROM user WHERE userid = ?", [userid])
    .then((result) => {
      const user = result[0][0];
      if (!user) throw new NotFoundError(`User ${userid} not found`);
      return user;
    });
};

// updateUserInfo function
module.exports.updateUserInfo = function updateUserInfo(userid, username, email, password) {
  return pool
    .query("UPDATE user SET username = ?, email = ?, password = ? WHERE userid = ?", [username, email, password, userid])
    .then((result) => {
      if (!result.affectedRows) throw new Error(`User ${userid} not found`);
      return;
    });
};

// deleteUserInfo function
module.exports.deleteUserInfo = function deleteUserInfo(userid) {
  return pool
    .query("DELETE FROM user WHERE userid = ?", [userid])
    .then((result) => {
      if (!result.affectedRows) throw new NotFoundError(`User ${userid} not found`);
      return;
    });
};

// addNewUser function
module.exports.addNewUser = function addNewUser(username, email, password) {
  return pool
    .query("INSERT INTO user (username, email, password) VALUES (?, ?, ?)", [username, email, password])
    .then((result) => {
      const { insertId } = result[0];
      if (!insertId) throw new Error("Failed to add new user");
      return insertId;
    });
};
