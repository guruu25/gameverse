const pool = require('../database');

// Records Endpoint 1: Insert highscore after checking if it is the highest.

module.exports.updateHighscore = function (userid, gameid, highscore) {
  return pool
    .query(
      "SELECT MAX(highscore) AS maxScore FROM records WHERE userid = ? AND gameid = ?",
      [userid, gameid]
    )
    .then(([rows]) => {
      const maxScore = rows[0].maxScore;

      if (highscore > maxScore || maxScore === null) {
        return pool
          .query(
            "UPDATE records SET highscore = ? WHERE userid = ? AND gameid = ?",
            [highscore, userid, gameid]
          )
          .then(() => {
            return {
              success: true,
              message: "Highscore inserted successfully.",
            };
          });
      } else {
        return {
          success: false,
          message: "Highscore is not the highest. Not inserted.",
        };
      }
    })
    .catch((error) => {
      throw new Error(`Failed to insert highscore: ${error.message}`);
    });
};

// Records Endpoint 2: Get all highscores of the user with their userid

module.exports.getAllHighscore = function (userid) {
  return pool
    .query("SELECT userid , gameid , highscore FROM records WHERE userid = ?", [userid])
    .then((result) => {
      if (result.length === 0) {
        throw new NotFoundError(`User ${userid} not found`);
      }
      return result;
    });
};

// Records Endpoint 3: Get a specific highscore of the user with their userid and gameid

module.exports.getHighscore = function (userid, gameid) {
  return pool
    .query("SELECT highscore FROM records WHERE userid = ? AND gameid = ?", [userid, gameid])
    .then((highscores) => {
      if (highscores.length === 0) {
        throw new NotFoundError(`User ${userid} not found`);
      }
      
      const highscore = highscores[0][0].highscore;
      console.log("Retrieved highscore:", highscore); // Log the highscore
      
      return highscore;
    });
};

module.exports.resetHighscore = function (userid, gameid) {
  const query = "UPDATE records SET highscore = 0 WHERE userid = ? AND gameid = ?";
  const values = [userid, gameid];

  return pool.query(query, values)
    .then((result) => {
      if (result.affectedRows === 0) {
        throw new NotFoundError(`User ${userid} not found`);
      }
      
      console.log("Highscore reset for User ID:", userid, "Game ID:", gameid);
      return result;
    })
    .catch((error) => {
      console.error("Error resetting highscore:", error);
      throw new InternalServerError("An error occurred while resetting highscore");
    });
};



// Records Endpoint 4: Delete highscore

module.exports.deleteHighscores = function (userid) {
  return pool
    .query("DELETE FROM records WHERE userid = ?", [userid])
    .then((result) => {
      if (result.affectedRows === 0) {
        throw new NotFoundError(`User ${userid} not found`);
      }
      return result;
    });
};