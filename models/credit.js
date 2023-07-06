// Function to insert the user's credits into the database
module.exports.insertUserCredits  = function insertUserCredits(userid, credits) {
  return pool
    .query("INSERT INTO user_credits(userid, credits) VALUES (?, ?)", [userid, credits])
    .then(() => {
      // Credits inserted successfully
      return;
    });
}
  
// Function to update the user's credits in the database
module.exports.updateUserCredits = function updateUserCredits(userid, credits) {
  return pool
    .query("UPDATE user SET credits = ? WHERE userid = ?", [credits, userid])
    .then(() => {
      // Credits updated successfully
      return;
    });
}

