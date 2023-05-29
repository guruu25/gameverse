const express = require("express");
const router = express.Router();
const records = require("../models/records.js");
const bodyParser = require("body-parser");
router.use(bodyParser.json());


router.get("/highscore", async (req, res) => {
  try {
      const highscore = await records.getAllHighscore();
      res.json({ highscore });
  } catch (error) {
      console.error('Error:', error);
      res.status(500).json({ error: 'An error occurred' });
  }
});

//getting all highscore to be displayed with userid as input

router.get("/api/allhighscore", async (req, res) =>{
  const { userid } = req.body;

  try {
    const result = await records.getAllHighscore(userid);

    if (result.success) {
      res.status(200).json({ message: 'Highscore displayed successfully' });
    } else {
      res.status(400).json({ message: 'Highscore  or user does not exist' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Internal server error' });
  }
});

router.get("/api/highscore", async (req, res) =>{
  const { userid ,gameid } = req.body;

  try {
    const result = await records.updateHighscore(userid);

    if (result.success) {
      res.status(200).json({ message: 'Highscore displayed successfully' });
    } else {
      res.status(400).json({ message: 'Highscore  or user does not exist' });
    }
  } catch (error) {
      console.error('Error:', error);
      res.status(500).json({ error: 'An error occurred' });
  }
});

module.exports = router;