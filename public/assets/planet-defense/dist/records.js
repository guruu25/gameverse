// Replace the existing record variable with the following line
let record = 0;

// ...

// Update the high score using a POST request when the game is over
function gameOver() {
  // ...

  // Replace the existing record assignment with the following code
  fetch('/highscore', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ score: destroyed })
  })
    .then(response => {
      if (response.ok) {
        return response.json();
      } else {
        throw new Error('Failed to update high score.');
      }
    })
    .then(data => {
      record = data.highScore;
    })
    .catch(error => {
      console.error(error);
    });
}

// ...

// Retrieve the high score using a GET request when the game starts
function game() {
  // ...

  fetch('/highscore')
    .then(response => {
      if (response.ok) {
        return response.json();
      } else {
        throw new Error('Failed to retrieve high score.');
      }
    })
    .then(data => {
      record = data.highScore;
      // Start the game after retrieving the high score
      start();
    })
    .catch(error => {
      console.error(error);
      // Start the game even if the high score couldn't be retrieved
      start();
    });

  // ...
}
