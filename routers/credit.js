// POST /api/update-credits endpoint
router.post("/api/update-credits", function (req, res) {
  const { userid, credits } = req.body;

  // Update the user's credits in the database
  updateUserCredits(userid, credits)
    .then(() => {
      console.log("Credits updated successfully");
      res.json({ success: true });
    })
    .catch((error) => {
      console.error("Error:", error);
      res.status(500).json({ success: false, error: "Internal server error" });
    });
});


// POST /api/insert-credits endpoint
router.post("/api/insert-credits", function (req, res) {
  const { userid, credits } = req.body;

  // Insert the user's credits into the database
  insertUserCredits(userid, credits)
    .then(() => {
      console.log("Credits inserted successfully");
      res.json({ success: true });
    })
    .catch((error) => {
      console.error("Error:", error);
      res.status(500).json({ success: false, error: "Internal server error" });
    });
});

  
  module.exports = router;
  