const express = require("express");
const createHttpError = require("http-errors");
const router = express.Router();
const records = require("../models/scores.js");
const bodyParser = require("body-parser");
router.use(bodyParser.json());

router.get("/userid/:userid", async (req, res) =>{
  const { userid } = req.params;

  try {
    const result = await records.getLowestscore(userid);
    console.log(result);
    if (result) {
      res.status(200).json({result:result, success: true, message: 'Lowest score displayed successfully' });
    } else {
      res.status(400).json({success: false, message: 'Lowest score or user does not exist' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Internal server error' });
  }
});

router.get("/userid/:userid", async (req, res) => {
  const { userid } = req.params;

  try {
    const result = await records.getAverageHighscore(userid);
    console.log(result);
    if (result) {
      res.status(200).json({ result: result, success: true, message: 'Average score displayed successfully' });
    } else {
      res.status(400).json({ success: false, message: 'Average score or user does not exist' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Internal server error' });
  }
});

module.exports = router;