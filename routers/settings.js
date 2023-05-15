const express = require("express");
const router = express.Router();
const fetch = require("node-fetch");
const User = require("../models/User.js");

router.get("/", async (req, res) => {
  const userId = req.session.userId;
  if (!userId) {
    return res.redirect("/login");
  }

  try {
    const user = await User.findById(userId);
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
    const response = await fetch(`/api/user/${userId}/background`);
    const data = await response.json();
    res.json(data);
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
    const response = await fetch(`/api/user/${userId}/background`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ background }),
    });
    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error("Failed to update user background", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

module.exports = router;
