const pool = require('../database')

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
  