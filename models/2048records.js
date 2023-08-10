const pool = require('../database');

module.exports.createNewScore = function (userid, gameid, score, duration) {
  return pool
    .query(
      "INSERT INTO record (userid, gameid, score, duration) VALUES (?, ?, ?, ?)",
      [userid, gameid, score, duration]
    )
    .then(() => {
      return {
        success: true,
        message: "Score inserted successfully.",
      };
    })
    .catch((error) => {
      throw new Error(`Failed to insert score: ${error.message}`);
    });
};

module.exports.getHighscore = function (userid, gameid) {
  return pool
    .query("SELECT MAX(score) AS highscore FROM record WHERE userid = ? AND gameid = ?", [userid, gameid])
    .then((highscores) => {
      if (highscores.length === 0) {
        throw new NotFoundError(`User ${userid} not found`);
      }
      const highscore = highscores[0].highscore;
      console.log("Retrieved highscore:", highscore);
      return highscore;
    });
};

module.exports.getAllHighscores = function (userid) {
  return pool
    .query("SELECT gameid, MAX(score) AS highscore FROM record WHERE userid = ? GROUP BY gameid", [userid])
    .then((highscores) => {
      if (highscores.length === 0) {
        throw new NotFoundError(`User ${userid} not found`);
      }
      return highscores;
    });
};

module.exports.resetHighscores = function (userid) {
  const query = "DELETE FROM record WHERE userid = ?";
  const values = [userid];

  return pool
    .query(query, values)
    .then((result) => {
      if (result.affectedRows === 0) {
        throw new NotFoundError(`User ${userid} not found`);
      }
      console.log("Highscores reset for User ID:", userid);
      return result;
    })
    .catch((error) => {
      console.error("Error resetting highscores:", error);
      throw new InternalServerError("An error occurred while resetting highscores");
    });
};

module.exports.getLeaderboard = function (gameid) {
  const gameid = 2;
  return pool
    .query(
      "SELECT userid, MAX(score) AS highscore FROM record WHERE gameid = ? GROUP BY userid ORDER BY highscore DESC LIMIT 5",
      [gameid]
    )
    .then((leaderboard) => {
      if (leaderboard.length === 0) {
        throw new NotFoundError(`No records found for game ${gameid}`);
      }
      return leaderboard;
    });
};
