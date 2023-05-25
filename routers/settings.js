const express = require("express");
const router = express.Router();
const settings = require("../models/settings.js");

function requireLogin(req, res, next) {
  const userid = req.session.userid;
  if (!userid) {
    return res.redirect("/login");
  }
  next();
}

router.get("/", requireLogin, async (req, res) => {
  const userid = req.session.userid;
  try {
    const user = await settings.getUserSettings(userid);
    res.render("settings", { user });
  } catch (error) {
    console.error("Failed to retrieve user", error);
    res.status(500).send("Internal Server Error");
  }
});

router.get("/background", requireLogin, async (req, res) => {
  const userid = req.session.userid;
  try {
    const userSettings = await settings.getUserSettings(userid);
    res.json({ background: userSettings.background });
  } catch (error) {
    console.error("Failed to retrieve user background", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

router.post("/background", requireLogin, async (req, res) => {
  const userid = req.session.userid;
  const { background } = req.body;
  try {
    await settings.updateBackgroundPreference(userid, background);
    res.json({ message: "User background updated successfully" });
  } catch (error) {
    console.error("Failed to update user background", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

router.get("/volume", requireLogin, async (req, res) => {
  const userid = req.session.userid;
  try {
    const userSettings = await settings.getUserSettings(userid);
    res.json({ volume: userSettings.volume });
  } catch (error) {
    console.error("Failed to retrieve user volume", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

router.post("/volume", requireLogin, async (req, res) => {
  const userid = req.session.userid;
  const { volume } = req.body;
  try {
    await settings.updateVolumePreference(userid, volume);
    res.json({ message: "User volume updated successfully" });
  } catch (error) {
    console.error("Failed to update user volume", error);
    res.status(500).json({ message: "Internal Server Error" });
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
