document.addEventListener("DOMContentLoaded", function () {
    // Get the delete button element
    const deleteButton = document.getElementById("delete");

    // Add onclick event listener to the delete button
    deleteButton.onclick = function () {
        // Get the user ID from the input field
        const deleteUseridInput = document.getElementById("userid-1");
        const deleteUserid = parseInt(deleteUseridInput);

        // Perform the delete operation with the user ID
        deleteRecord(deleteUserid);
    };


    // Get the delete button element
    const displayButton = document.getElementById("display");

    // Add onclick event listener to the display button
    displayButton.onclick = function () {
        // Get the user ID from the input field
        const displayUseridInput = document.getElementById("userid-2");
        const displayUserid = displayUseridInput.value;

        // Perform the display operation with the user ID
        displayRecords(displayUserid);
    };
});

// Function to delete the record with the provided user ID
function deleteRecord(userid) {
    fetch("/api/highscore/delete", {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            userid
        }),
    })
        .then((response) => {
            // Check the URL of the response
            console.log("Connected to:", response.url);
            return response.json();
        })
        .then((data) => {
            console.log(data);
            if (data.success) {
                alert("Score submitted successfully.");
            } else {
                alert("Failed to submit score. Please try again.");
                console.error("Error:", data);
                // Log additional information about the error
                console.log("Error status:", data.status);
                console.log("Error message:", data.message);
            }
        })
        .catch((error) => {
            console.error("Error:", error);
            // Log additional information about the error
            console.log("Error status:", error.status);
            console.log("Error message:", error.message);
        });
}


// Function to display all records for the provided user ID
function displayRecords(userid) {
    // Make the API request or retrieve the records from the database
    const url = `/api/highscore/userid/${userid}`;
    fetch(url)
        .then((response) => {
            // Check the URL of the response
            console.log("Connected to:", response.url);
            return response.json();
        })
        .then((data) => {
            console.log(data);
            if (data.success) {
                alert("Userid, gameid and highscore retrieved successfully.");
                
                const records = data.result[0];
                const recordContainer = document.getElementById("recordContainer");
                recordContainer.innerHTML = ""; // Clear the existing content

                for (let record of records) {
                    const recordElement = document.createElement("p");
                    recordElement.textContent = `User ID: ${record.userid}, Game ID: ${record.gameid}, Highscore: ${record.highscore}`;
                    recordContainer.appendChild(recordElement);
                }
            } else {
                alert("Failed to submit score. Please try again.");
                console.error("Error:", data);
                // Log additional information about the error
                console.log("Error status:", data.status);
                console.log("Error message:", data.message);
            }
        })
        .catch((error) => {
            console.error("Error:", error);
            // Log additional information about the error
            console.log("Error status:", error.status);
            console.log("Error message:", error.message);
        });
}
