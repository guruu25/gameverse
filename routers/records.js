const express = require("express");
const router = express.Router();


router.post('/highscore', async (req, res) => {
  const { userid, gameid, highscore } = req.body;

  try {
    await insertHighscore(userd, gameid, highscore);
    res.status(201).json({ message: 'Highscore inserted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Internal server error' });
  }
});

router.get("/", function (req, res) {
  res.send("");
});

module.exports = router;