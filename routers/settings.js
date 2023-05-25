const express = require("express");
const router = express.Router();
const settings = require("../models/settings.js");

function requireLogin(req, res, next) {
  const userid = req.session.userid;
  if (!userid) {
    // Store the original URL of the settings page in the session
    req.session.originalUrl = req.originalUrl;
    return res.redirect("/login");
  }
  next();
}

router.get("/", requireLogin, async (req, res) => {
  const userid = req.session.userid;
  try {
    const user = await settings.getUserSettings(userid);
    res.render("settings", { userid, user }); // Pass the `userid` to the view template
  } catch (error) {
    console.error("Failed to retrieve user", error);
    res.status(500).send("Internal Server Error");
  }
});

router.get("/background", async (req, res) => {
  if (req.session.userid) {
    // User is logged in, retrieve the background preference from the database
    const userid = req.session.userid;
    try {
      const userSettings = await settings.getUserSettings(userid);
      res.json({ background: userSettings.background });
    } catch (error) {
      console.error("Failed to retrieve user background", error);
      res.status(500).json({ message: "Internal Server Error" });
    }
  } else {
    // User is not logged in, retrieve the temporary background preference from session
    const background = req.session.background || "light";
    res.json({ background });
  }
});

router.post("/background", async (req, res) => {
  if (req.session.userid) {
    // User is logged in, update the background preference in the database
    const userid = req.session.userid;
    const { background } = req.body;
    try {
      await settings.updateBackgroundPreference(userid, background);
      res.json({ message: "User background updated successfully" });
    } catch (error) {
      console.error("Failed to update user background", error);
      res.status(500).json({ message: "Internal Server Error" });
    }
  } else {
    // User is not logged in, store the temporary background preference in session
    const { background } = req.body;
    req.session.background = background;
    res.json({ message: "Temporary background preference updated" });
  }
});

router.get("/volume", async (req, res) => {
  if (req.session.userid) {
    // User is logged in, retrieve the volume preference from the database
    const userid = req.session.userid;
    try {
      const userSettings = await settings.getUserSettings(userid);
      res.json({ volume: userSettings.volume });
    } catch (error) {
      console.error("Failed to retrieve user volume", error);
      res.status(500).json({ message: "Internal Server Error" });
    }
  } else {
    // User is not logged in, retrieve the temporary volume preference from session
    const volume = req.session.volume || 50;
    res.json({ volume });
  }
});

router.post("/volume", async (req, res) => {
  if (req.session.userid) {
    // User is logged in, update the volume preference in the database
    const userid = req.session.userid;
    const { volume } = req.body;
    try {
      await settings.updateVolumePreference(userid, volume);
      res.json({ message: "User volume updated successfully" });
    } catch (error) {
      console.error("Failed to update user volume", error);
      res.status(500).json({ message: "Internal Server Error" });
    }
  } else {
    // User is not logged in, store the temporary volume preference in session
    const { volume } = req.body;
    req.session.volume = volume;
    res.json({ message: "Temporary volume preference updated" });
  }
});

router.delete("/", requireLogin, async (req, res) => {
  const userid = req.session.userid;
  try {
    await settings.deleteUserSettings(userid);
    res.json({ message: "User settings deleted successfully" });
  } catch (error) {
    console.error("Failed to delete user settings", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

module.exports = router;
