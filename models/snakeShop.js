const pool = require('../database')

//  update the status, reject/accepted
module.exports.insertsScore = function insertsScore(score) {
    return pool.query("INSERT INTO snakeShop (score) values (?)", [score])
        .then(([response]) => {
            if (!response.affectedRows) throw new Error(`Something went wrong with status updating`);
        })
        .catch((error) => {
            throw error;
        });

};