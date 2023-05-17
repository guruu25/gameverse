const { getConnection } = require("./databaseConnection");

module.exports.getHighscore = function getAllHighscore(highscore) {
    const connection = getConnection();
    return connection
      .get("SELECT * FROM user WHERE highscore = ?", [highscore])
      .then((highscore) => {
        if (!highscore) throw new NotFoundError(`User ${highscore} not found`);
        return user;
      });
  };

  module.exports.deleteHighscore = function deleteHighscore(highscore) {
    const connection = getConnection();
    return connection
      .run("DELETE FROM user WHERE highscore = ?", [highscore])
      .then((response) => {
        if (response.changes === 0) throw new NotFoundError(`User ${highscore} not found`);
        return;
      });
  };

  