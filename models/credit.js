// Function to update the user's credits in the database
module.exports.updateUserCredits = function updateUserCredits(userid, credits) {
  return pool
    .query("UPDATE user_credits SET credits = ? WHERE userid = ?", [
      credits,
      userid,
    ])
    .then(() => {
      // Credits updated successfully
      return;
    });
};

// Function to retrieve the user's credits from the database
module.exports.getUserCredits = function getUserCredits(userid) {
  return pool
    .query("SELECT credits FROM user_credits WHERE userid = ?", [userid])
    .then((result) => {
      const credits = result[0].credits;
      return credits;
    });
};
