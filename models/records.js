const pool = require('../database')

// Records Endpoint 1 : to insert highscore after checking if highscore is the highest then insert.

module.exports.updateHighscore = function (userid, gameid, highscore) {
  const connection = getConnection();

  return connection
    .query(
      "SELECT MAX(highscore) AS maxScore FROM records WHERE userid = ? AND gameid = ?",
      [userid, gameid]
    )
    .then(([rows]) => {
      const maxScore = rows[0].maxScore;

      if (highscore > maxScore || maxScore === null) {
        return connection
          .run(
            "UPDATE records SET highscore = ? WHERE userid = ? AND gameid = ?",
            [userid, gameid, highscore]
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

// Records Endpoint 2 : get all highscores of the user with their userid 

module.exports.getAllHighscore = function (userid) {
  const connection = getConnection();
  return connection
    .get("SELECT * FROM records WHERE userid = ?", [userid])
    .then((highscore) => {
      if (!highscore) throw new NotFoundError(`User ${highscore} not found`);
      return user;
    });
};

// Records Endpoint 3 : get a specific highscore of the user with their userid and gameid


module.exports.getHighscore = function (userid) {
  const connection = getConnection();
  return connection
    .get("SELECT * FROM records WHERE userid = ? AND gameid = ? ", [userid , gameid])
    .then((highscore) => {
      if (!highscore) throw new NotFoundError(`User ${highscore} not found`);
      return user;
    });
};

// working on it 
module.exports.deleteHighscore = function deleteHighscore(userid) {
  const connection = getConnection();
  return connection
    .run("DELETE FROM records WHERE highscore = ?", [userid])
    .then((response) => {
      if (response.changes === 0)
        throw new NotFoundError(`User ${userid} not found`);
      return;
    });
};

// // Export a function to retrieve the highscore
// module.exports.getHighScore = function() {
//   return new Promise((resolve, reject) => {
//     // Perform the query to retrieve the highscore
//     pool.query('SELECT highscore FROM records', function(error, results) {
//       if (error) {
//         reject(error);
//       } else {
//         // Extract the highscore from the result
//         const highscore = results[0].highscore;
//         resolve(highscore);
//       }
//     });
//   });
// };

// module.exports.updateHighScore = function(newHighScore) {
//   return new Promise((resolve, reject) => {
//     // Perform the query to update the highscore
//     pool.query('UPDATE records SET highscore = ? WHERE userid = 1', [newHighScore], function(error, results) {
//       if (error) {
//         reject(error);
//       } else {
//         resolve();
//       }
//     });
//   });
// };

//   module.exports.deleteHighscore = function deleteHighscore(userid) {
//     const connection = getConnection();
//     return connection
//       .run("DELETE FROM records WHERE highscore = ?", [userid])
//       .then((response) => {
//         if (response.changes === 0) throw new NotFoundError(`User ${userid} not found`);
//         return;
//       });
//   };
module.exports = {
    getAllHighscore: () => {
        return new Promise((resolve, reject) => {
            pool.query('SELECT highscore FROM records', (error, results) => {
                if (error) {
                    reject(error);
                } else {
                    const highscores = results.map(result => result.highscore);
                    resolve(highscores);
                }
            });
        });
    },
    updateHighscore: (gameId) => {
      
        return new Promise((resolve, reject) => {
            pool.query('UPDATE records SET highscore = 20 WHERE gameid = ?', [gameId], (error, results) => {
                if (error) {
                    reject(error);
                } else {
                    resolve(results.affectedRows);
                }
            });
        });
    },
    deleteHighscore: (gameId) => {
        return new Promise((resolve, reject) => {
            pool.query('DELETE FROM records WHERE gameid = ?', [gameId], (error, results) => {
                if (error) {
                    reject(error);
                } else {
                    resolve(results.affectedRows);
                }
            });
        });
    },
};
  