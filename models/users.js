const { getConnection } = require("./databaseConnection");
const {
    NotFoundError,
    DuplicateEntryError,
    SqlLiteErrorCodes,
} = require("./errors");

// getUserInfo function
module.exports.getUserInfo = function getUserInfo(userid) {
    const connection = getConnection();
    return connection
      .get("SELECT * FROM user WHERE userid = ?", [userid])
      .then((user) => {
        if (!user) throw new NotFoundError(`User ${userid} not found`);
        return user;
      });
  };

// updateUserInfo function
module.exports.updateUserInfo = function updateUserInfo(userid, username, email, password) {
    const connection = getConnection();
    return connection
      .run("UPDATE user SET username = ?, email = ?, password = ? WHERE userid = ?", [username, email, password, userid])
      .then((response) => {
        if (response.changes === 0) throw new NotFoundError(`User ${userid} not found`);
        return;
      });
  };
  
// deleteUserInfo function
module.exports.deleteUserInfo = function deleteUserInfo(userid) {
    const connection = getConnection();
    return connection
      .run("DELETE FROM user WHERE userid = ?", [userid])
      .then((response) => {
        if (response.changes === 0) throw new NotFoundError(`User ${userid} not found`);
        return;
      });
  };

// addNewUser function
module.exports.addNewUser = function addNewUser(username, email, password) {
    const connection = getConnection();
    return connection
      .run("INSERT INTO user (username, email, password) VALUES (?, ?, ?)", [username, email, password])
      .then((response) => {
        if (!response.lastInsertRowid) throw new Error("Failed to add new user");
        return response.lastInsertRowid;
      });
  };
  