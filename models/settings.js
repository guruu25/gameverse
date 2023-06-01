const { pool } = require("../database");
const { NotFoundError } = require("../errors");

// Get user settings by user ID
module.exports.getUserSettings = (userid) => {
  return pool
    .query("SELECT * FROM settings WHERE userid = ?", [userid])
    .then((settings) => {
      if (!settings) throw new NotFoundError(`Settings not found for user ${userid}`);
      return settings;
    });
};

// Create user settings
// Create or update user settings
module.exports.createUserSettings = async (userid, background, volume) => {
  try {
    const existingSettings = await pool.query("SELECT * FROM settings WHERE userid = ?", [userid]);
    if (existingSettings.length) {
      // Settings exist, perform an update
      const response = await pool.query(
        "UPDATE settings SET background = ?, volume = ? WHERE userid = ?",
        [background, volume, userid]
      );
      if (!response.affectedRows) throw new Error(`Failed to update settings for user ${userid}`);
    } else {
      // Settings don't exist, perform an insert
      const response = await pool.query(
        "INSERT INTO settings (userid, background, volume) VALUES (?, ?, ?)",
        [userid, background, volume]
      );
      if (!response.affectedRows) throw new Error(`Failed to create settings for user ${userid}`);
    }
  } catch (error) {
    throw error;
  }
};


// Delete user settings
module.exports.deleteUserSettings = (userid) => {
  return pool
    .query("DELETE FROM settings WHERE userid = ?", [userid])
    .then((response) => {
      if (!response.affectedRows) throw new NotFoundError(`Settings not found for user ${userid}`);
      return;
    });
};

// Update user background preference
module.exports.updateBackgroundPreference = (userid, background) => {
  return pool
    .query("UPDATE settings SET background = ? WHERE userid = ?", [background, userid])
    .then((response) => {
      if (!response.affectedRows) throw new NotFoundError(`Settings not found for user ${userid}`);
      return;
    });
};

// Update user volume preference
module.exports.updateVolumePreference = (userid, volume) => {
  return pool
    .query("UPDATE settings SET volume = ? WHERE userid = ?", [volume, userid])
    .then((response) => {
      if (!response.affectedRows) throw new NotFoundError(`Settings not found for user ${userid}`);
      return;
    });
};
