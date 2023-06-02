const pool = require('../database');

module.exports.getLowestscore = function (userid) {
  return pool
    .query("SELECT userid, MIN(highscore) AS LowestHighscore FROM records GROUP BY userid WHERE userid = ?", [userid])
    .then((result) => {
      if (result.length === 0) {
        throw new NotFoundError(`User ${userid} not found`);
      }
      return result;
    });
};

module.exports.getAverageHighscore = function (userid) {
  return pool
    .query("SELECT AVG(highscore) AS average_highscore FROM records WHERE userid = ?", [userid])
    .then((result) => {
      if (result.length === 0) {
        throw new NotFoundError(`User ${userid} not found`);
      }
      return result[0].average_highscore;
    });
};