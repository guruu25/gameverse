const express = require("express");
const router = express.Router();
const fetch = require("node-fetch");
const settings = require("../models/settings.js");


router.get("/", async (req, res) => {
  const userId = req.session.userId;
  if (!userId) {
    return res.redirect("/login");
  }

  try {
    const user = await settings.getUserSettings(userId);
    res.render("settings", { user });
  } catch (error) {
    console.error("Failed to retrieve user", error);
    res.status(500).send("Internal Server Error");
  }
});

router.get("/background", async (req, res) => {
  const userId = req.session.userId;
  if (!userId) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  try {
    const userSettings = await settings.getUserSettings(userId);
    res.json({ background: userSettings.background });
  } catch (error) {
    console.error("Failed to retrieve user background", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

router.post("/background", async (req, res) => {
  const userId = req.session.userId;
  if (!userId) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const { background } = req.body;

  try {
    await settings.updateBackgroundPreference(userId, background);
    res.json({ message: "User background updated successfully" });
  } catch (error) {
    console.error("Failed to update user background", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

router.get("/volume", async (req, res) => {
  const userId = req.session.userId;
  if (!userId) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  try {
    const userSettings = await settings.getUserSettings(userId);
    res.json({ volume: userSettings.volume });
  } catch (error) {
    console.error("Failed to retrieve user volume", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

router.post("/volume", async (req, res) => {
  const userId = req.session.userId;
  if (!userId) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const { volume } = req.body;

  try {
    await settings.updateVolumePreference(userId, volume);
    res.json({ message: "User volume updated successfully" });
  } catch (error) {
    console.error("Failed to update user volume", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

module.exports = router;
