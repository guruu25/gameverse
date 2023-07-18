const express = require("express");
const createHttpError = require("http-errors");
const router = express.Router();
const gamerecords = require("../models/2048records.js");
const bodyParser = require("body-parser");
router.use(bodyParser.json());

// Endpoint to insert a new highscore for a user
router.post('/insert', (req, res) => {
  const { userid, gameid, score, duration } = req.body;

  recordsModel
    gamerecords.createNewScore(userid, gameid, score, duration) // Corrected function name
    .then((result) => {
      res.json(result);
    })
    .catch((error) => {
      res.status(500).json({ success: false, message: error.message });
    });
});

// Endpoint to get the highscore for a specific user and game
router.get('/highscore/:userid/:gameid', (req, res) => {
  const { userid, gameid } = req.params;

  recordsModel
    gamerecords.getHighscore(userid, gameid)
    .then((highscore) => {
      res.json({ highscore });
    })
    .catch((error) => {
      res.status(500).json({ success: false, message: error.message });
    });
});

// Endpoint to get all highscores for a specific user
router.get('/highscores/:userid', (req, res) => {
  const { userid } = req.params;

  recordsModel
    gamerecords.getAllHighscores(userid) // Corrected function name
    .then((highscores) => {
      res.json(highscores);
    })
    .catch((error) => {
      res.status(500).json({ success: false, message: error.message });
    });
});

// Endpoint to reset highscores for a specific user
router.post('/reset/:userid', (req, res) => {
  const { userid } = req.params;

  recordsModel
    gamerecords.resetHighscores(userid) // Corrected function name
    .then((result) => {
      res.json(result);
    })
    .catch((error) => {
      res.status(500).json({ success: false, message: error.message });
    });
});

// Endpoint to get the leaderboard for a specific game
router.get('/leaderboard/:gameid', (req, res) => {
  const { gameid } = req.params;

  recordsModel
    gamerecords.getLeaderboard(gameid)
    .then((leaderboard) => {
      res.json(leaderboard);
    })
    .catch((error) => {
      res.status(500).json({ success: false, message: error.message });
    });
});

module.exports = router;
