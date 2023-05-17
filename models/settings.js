const { getConnection } = require("./databaseConnection");
const { NotFoundError } = require("./errors");

// Get user settings by user ID
module.exports.getUserSettings = function getUserSettings(userId) {
  const connection = getConnection();
  return connection
    .get("SELECT * FROM settings WHERE user_id = ?", [userId])
    .then((settings) => {
      if (!settings) throw new NotFoundError(`Settings not found for user ${userId}`);
      return settings;
    });
};

// Update user background preference
module.exports.updateBackgroundPreference = function updateBackgroundPreference(userId, background) {
  const connection = getConnection();
  return connection
    .run("UPDATE settings SET background = ? WHERE user_id = ?", [background, userId])
    .then((response) => {
      if (!response.affectedRows) throw new NotFoundError(`Settings not found for user ${userId}`);
      return;
    });
};

// Update user volume preference
module.exports.updateVolumePreference = function updateVolumePreference(userId, volume) {
  const connection = getConnection();
  return connection
    .run("UPDATE settings SET volume = ? WHERE user_id = ?", [volume, userId])
    .then((response) => {
      if (!response.affectedRows) throw new NotFoundError(`Settings not found for user ${userId}`);
      return;
    });
};
