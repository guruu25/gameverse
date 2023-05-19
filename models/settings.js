const { pool } = require("./databaseConnection");
const { NotFoundError } = require("./errors");

// Get user settings by user ID
module.exports.getUserSettings = function getUserSettings(userId) {
  return pool.query("SELECT * FROM settings WHERE user_id = ?", [userId])
    .then((settings) => {
      if (!settings) throw new NotFoundError(`Settings not found for user ${userId}`);
      return settings;
    });
};

// Update user background preference
module.exports.updateBackgroundPreference = function updateBackgroundPreference(userId, background) {

  return pool.query("UPDATE settings SET background = ? WHERE user_id = ?", [background, userId])
    .then((response) => {
      if (!response.affectedRows) throw new NotFoundError(`Settings not found for user ${userId}`);
      return;
    });
};

// Update user volume preference
module.exports.updateVolumePreference = function updateVolumePreference(userId, volume) {
  
  return pool.query("UPDATE settings SET volume = ? WHERE user_id = ?", [volume, userId])
    .then((response) => {
      if (!response.affectedRows) throw new NotFoundError(`Settings not found for user ${userId}`);
      return;
    });
};
