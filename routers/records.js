const express = require("express");
const router = express.Router();
const records = require("../models/records.js");
const bodyParser = require("body-parser");
router.use(bodyParser.json());


// update highscore in sql table using userid , gameid and highscore as input
router.put('/api/highscore', async (req, res) => {
  const { userid, gameid, highscore } = req.body;

  try {
    const result = await records.updateHighscore(userid, gameid, highscore);

    if (result.success) {
      res.status(200).json({ message: 'Highscore updated successfully' });
    } else {
      res.status(400).json({ message: 'Highscore is not higher. Not updated.' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Internal server error' });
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
    res.status(500).json({ message: 'Internal server error' });
  }
});

module.exports = router;