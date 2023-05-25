
const pool = require('../database')
const {
    NotFoundError,
    DuplicateEntryError,
} = require("../errors");


//4 sending sql statement
//updated code from above
module.exports.getReceivedFriends = function getReceivedFriends(gameid, userid) {
    return pool.query("Select * from friends join user on friends.received_request=user.userid where gameid=? and sent_request=?", [gameid, userid])
        .then(([rows]) => {
            if (!rows || rows.length === 0) {
                throw new NotFoundError(`Details ${gameid}, ${userid}`);
            }

            return rows;
        });
};

//4 sending sql statement
module.exports.getFriends = function getFriends(gameid, userid) {
    return pool.query("Select username from friends join user on user.userid=friends.sent_request or user.userid=friends.received_request where gameid=  ? and status='Accepted' and user.userid not in (userid= ?)", [gameid, userid])
        .then(([rows]) => {
            if (!rows || rows.length === 0) {
                throw new NotFoundError(`Details ${gameid}`);
            }

            return rows;
        });
};

module.exports.getSentReqFriends = function getSentReqFriends(gameid, userid) {
    return pool.query("Select * from friends join user on friends.sent_request=user.userid where gameid=? and received_request=?", [gameid, userid])
        .then(([rows]) => {
            if (!rows || rows.length === 0) {
                throw new NotFoundError(`Details ${gameid}, ${userid}`);
            }
            return rows;
        });
};

//4 sending sql statement

module.exports.searchByUsername = function searchByUsername(username) {
    return pool.query("SELECT * FROM user WHERE username=?", [username])
        .then(([rows]) => {
            if (!rows || rows.length === 0) {
                throw new NotFoundError(`Details ${username}`);
            }

            return rows;
        });
};


//4 sending sql statement
//updated code from above
module.exports.addNewFriends = function addNewFriends(gameid, received_request, sent_request) {
    return pool.query("INSERT INTO friends (gameid,received_request, sent_request) VALUES (?, ?,?)", [gameid, received_request, sent_request])
        .then(([result]) => {
            if (result.affectedRows !== 1) {
                throw new NotFoundError(`Details ${gameid}${received_request} ${sent_request}`);
            }
        })
        .catch((error) => {
            throw error;
        });
};


//updated code from above
module.exports.deleteFriends = function deleteFriends(received_request, sent_request, gameId) {
    return pool.query("DELETE FROM friends WHERE received_request=? AND sent_request=? and gameid=?", [received_request, sent_request, gameId])
        .then(([response]) => {
            if (!response.affectedRows) throw new NotFoundError(`Friends ${sent_request} ${received_request}`);
        });
};

module.exports.updateStatus = function updateStatus(status, id) {
    return pool.query("UPDATE friends set status=? where id=?", [status, id])
        .then(([response]) => {
            if (!response.affectedRows) throw new NotFoundError(`Friends ${sent_request} ${received_request}`);
        });

};


