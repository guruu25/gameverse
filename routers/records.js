const express = require("express");
const createHttpError = require("http-errors");
const router = express.Router();
const records = require("../models/records.js");
const bodyParser = require("body-parser");
router.use(bodyParser.json());




router.get("/api/highscore/:userid/:gameid", async (req, res) =>{
  const userid = req.params.userid;
  const gameid  = req.params.gameid;

  try {
    const result = await records.getHighscore(userid, gameid);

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



//getting all highscore to be displayed with userid as input

router.get("/api/highscore/userid", async (req, res) =>{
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


router.get("/api/highscore", async (req, res) => {
  try {
      const highscore = await records.getAllHighscore();
      res.json({ highscore });
  } catch (error) {
      console.error('Error:', error);
      res.status(500).json({ error: 'An error occurred' });
  }
});



module.exports = router;



// update highscore in sql table using userid , gameid and highscore as input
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