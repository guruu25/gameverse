const express = require("express");
const router = express.Router();
const records = require("../models/records.js");

// router.put('/highscore', async (req, res) => {
//   const { userid, gameid, highscore } = req.body;

//   try {
//     const result = await records.updateHighscore(userid, gameid, highscore);

//     if (result.success) {
//       res.status(200).json({ message: 'Highscore updated successfully' });
//     } else {
//       res.status(400).json({ message: 'Highscore is not higher. Not updated.' });
//     }
//   } catch (error) {
//     res.status(500).json({ message: 'Internal server error' });
//   }
// });

// // Define a GET endpoint to retrieve the highscore
// router.get('/highscore', function(req, res) {
//   database.getHighScore()
//     .then(highscore => {
//       res.json({ highscore });
//     })
//     .catch(error => {
//       res.status(500).json({ error: 'Failed to retrieve highscore' });
//     });
// });

router.get("/highscore", async (req, res) => {
  try {
      const highscore = await records.getAllHighscore();
      res.json({ highscore });
  } catch (error) {
      console.error('Error:', error);
      res.status(500).json({ error: 'An error occurred' });
  }
});

router.put("/highscore/:gameId", async (req, res) => {
  try {
      const gameId = req.params.gameId;
      await records.updateHighscore(gameId);
      const updatedHighscore = await records.getHighscore(gameId);
      res.json({ highscore: updatedHighscore });
  } catch (error) {
      console.error('Error:', error);
      res.status(500).json({ error: 'An error occurred' });
  }
});

router.delete("/highscore/:gameId", async (req, res) => {
  try {
      const gameId = req.params.gameId;
      await records.deleteHighscore(gameId);
      res.json({ message: 'Highscore deleted' });
  } catch (error) {
      console.error('Error:', error);
      res.status(500).json({ error: 'An error occurred' });
  }
});

module.exports = router;