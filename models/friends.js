// const { getConnection } = require("./databaseConnection");
// const {
//     NotFoundError,
//     DuplicateEntryError,
//     SqlLiteErrorCodes,
// } = require("./errors");


// module.exports.getModules = function getModules() {
//     const connection = getConnection();
//     return connection.all("SELECT * FROM modules").then((modules) => {
//         return modules;
//     });
// };

// module.exports.getModule = function getModule(code) {
//     const connection = getConnection();
//     return connection
//         .get("SELECT * FROM modules WHERE code = ?", [code])
//         .then((module) => {
//             if (!module) throw new NotFoundError(`Module ${code}`);
//             return module;
//         });
// };

// //4 sending sql statement
// module.exports.getReceivedFriends = function getReceivedFriends(gameid, userid) {
//     const connection = getConnection();
//     return connection
//         //5
//         .get("SELECT * FROM friends where gameid=1 and received_request=1", [gameid, userid])
//         .then((list) => {
//             if (!list) throw new NotFoundError(`Details ${gameid, userid}`);
//             return list;
//         });
// };
// //4 sending sql statement
// module.exports.getSentReqFriends = function getSentReqFriends(gameid, userid) {
//     const connection = getConnection();
//     return connection
//         //5
//         .get("SELECT * FROM friends where gameid=1 and sent_request=1", [gameid, userid])
//         .then((list) => {
//             if (!list) throw new NotFoundError(`Details ${gameid, userid}`);
//             return list;
//         });
// };
// //4 sending sql statement
// module.exports.searchByUsername = function searchByUsername(username) {
//     const connection = getConnection();
//     return connection
//         //5
//         .get("SELECT * FROM user where username=?", [username])
//         .then((list) => {
//             if (!list) throw new NotFoundError(`Details ${username}`);
//             return list;
//         });
// };

// //4 sending sql statement
// module.exports.addNewFriends = function addNewFriends(received_request, sent_request) {
//     const connection = getConnection();
//     return connection
//         //5
//         .get("INSERT into friends (received_request,sent_request) VALUES (?,?)", [received_request, sent_request])
//         .then((list) => {
//             if (!list) throw new NotFoundError(`Details ${received_request}  ${sent_request}`);
//             return list;
//         });
// };
// module.exports.updateStatus = function updateStatus(id, status) {
//     const connection = getConnection();
//     return connection
//         .run("UPDATE modules SET status = ? WHERE id = ?", [status, id])
//         .then((response) => {
//             if (!response.changes) throw new NotFoundError(`Module ${status}  ${id}`);
//             return;
//         });
// };

// module.exports.deleteFriends = function deleteFriends(received_request, sent_request) {
//     const connection = getConnection();
//     return connection
//         .run("DELETE FROM friends WHERE received_request=? and  =sent_request=?", [received_request, sent_request])
//         .then((response) => {
//             if (!response.changes) throw new NotFoundError(`Module ${sent_request} ${received_request}`);
//             return;
//         });
// };

// module.exports.deleteUserInfo = function deleteUserInfo(code) {
//     const connection = getConnection();
//     return connection
//         .run("DELETE FROM user WHERE userid=?", [code])
//         .then((response) => {
//             if (!response.changes) throw new NotFoundError(`Module ${code}`);
//             return;
//         });
// };
