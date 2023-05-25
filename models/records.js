const { getConnection } = require("../database");

// Records Endpoint 1 : to insert highscore after checking if highscore is the highest then insert.

module.exports.updateHighscore = function (userid, gameid, highscore) {
  const connection = getConnection();
  
  return connection
    .query("SELECT MAX(highscore) AS maxScore FROM records WHERE userid = ? AND gameid = ?", [userid, gameid])
    .then(([rows]) => {
      const maxScore = rows[0].maxScore;
      
      if (highscore > maxScore || maxScore === null) {
        return connection.run("UPDATE records SET highscore = ? WHERE userid = ? AND gameid = ?", [userid, gameid, highscore])
          .then(() => {
            return { success: true, message: "Highscore inserted successfully." };
          });
      } else {
        return { success: false, message: "Highscore is not the highest. Not inserted." };
      }
    })
    .catch((error) => {
      throw new Error(`Failed to insert highscore: ${error.message}`);
    });
};

module.exports.getAllHighscore = function (userid) {
    const connection = getConnection();
    return connection
      .get("SELECT * FROM records WHERE userid = ?", [userid])
      .then((highscore) => {
        if (!highscore) throw new NotFoundError(`User ${highscore} not found`);
        return user;
      });
  };

  module.exports.deleteHighscore = function deleteHighscore(userid) {
    const connection = getConnection();
    return connection
      .run("DELETE FROM records WHERE highscore = ?", [userid])
      .then((response) => {
        if (response.changes === 0) throw new NotFoundError(`User ${userid} not found`);
        return;
      });
  };

  