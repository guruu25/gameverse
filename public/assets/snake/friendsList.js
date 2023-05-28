const gameId = +localStorage.getItem('gameid');
const userId = +localStorage.getItem('userid');

function displayGameHistory(modulesBody, data) {
    // Clear any existing content
    modulesBody.innerHTML = "";

    // Iterate over the data and populate the game history list
    data.forEach((game) => {
        // Create a new list item element
        const listItem = document.createElement("li");

        // Create a paragraph element for the score
        const scoreParagraph = document.createElement("p");
        scoreParagraph.textContent = `Score: ${game.highscore}`;

        // Create a paragraph element for the date
        const dateParagraph = document.createElement("p");
        dateParagraph.textContent = `Date: ${game.time_stamp}`;

        // Append the score and date paragraphs to the list item
        listItem.appendChild(scoreParagraph);
        listItem.appendChild(dateParagraph);

        // Append the list item to the game history list
        modulesBody.appendChild(listItem);
    });
}
function displayFriendList(modulesBody, friendsRequests) {
    const friendsList = document.getElementById("friends-requests-list");

    // Clear the existing content
    modulesBody.innerHTML = "";

    // Create a list item for each friend request
    friendsRequests.forEach((request) => {
        const listItem = document.createElement("li");
        listItem.textContent = `${request.username}`;
        friendsList.appendChild(listItem);
    });
}
function displayReceivedList(modulesBody, receivedRequests) {
    // Clear the existing list
    modulesBody.innerHTML = "";

    // Create a new list item for each received request
    receivedRequests.forEach((request) => {
        const listItem = document.createElement("li");

        // Create a container div for the request details and buttons
        const container = document.createElement("div");
        container.classList.add("request-container");

        // Create a span to display the username
        const usernameSpan = document.createElement("span");
        usernameSpan.innerText = `${request.username}`;

        // Create a tick button to accept the request
        const acceptButton = document.createElement("button");
        acceptButton.innerText = "✔";
        acceptButton.classList.add("accept-button");
        const id = +`${request.id}`
        // Add event listener to accept button
        acceptButton.addEventListener("click", (request) => {
            acceptRequest(id, acceptButton, listItem);
        });

        // Create a reject button to reject the request
        const rejectButton = document.createElement("button");
        rejectButton.innerText = "X";
        rejectButton.classList.add("reject-button");

        // Add event listener to reject button
        rejectButton.addEventListener("click", (request) => {
            rejectRequest(id, rejectButton, listItem);
        });

        // Append the username span, accept button, and reject button to the container
        container.appendChild(usernameSpan);
        container.appendChild(acceptButton);
        container.appendChild(rejectButton);

        // Append the container to the list item
        listItem.appendChild(container);

        // Append the list item to the modules body
        modulesBody.appendChild(listItem);
    });
}
function displaySentList(modulesBody, sentRequests) {
    // Clear the existing list
    modulesBody.innerHTML = "";
    console.log(sentRequests);

    // Create a new list item for each received request
    sentRequests.forEach((request) => {

        const listItem = document.createElement("li");
        listItem.classList.add("sent-requests-list");

        // Create a span to display the request details
        const requestDetails = document.createElement("span");
        requestDetails.innerText = `${request.username} ${request.status}`;

        // Create a cancel button
        const cancelButton = document.createElement("button");
        cancelButton.innerText = "Cancel";
        cancelButton.classList.add("cancel-button");

        // Add event listener to cancel button
        cancelButton.addEventListener("click", () => {
            cancelButton.textContent = "loading...";
            cancelButton.disabled = true;

            fetch(`/api/friends/${request.sent_request}/${request.received_request}/${gameId}`, {
                method: "DELETE",
            })
                .then((response) => {
                    if (response.ok) {
                        return {};
                    }
                    throw new Error("Request failed: " + response.status);
                })
                .then((body) => {
                    if (body.error) {
                        alert(body.error);
                    } else {
                        alert("Success!");
                    }
                })
                .catch((error) => {
                    console.error("Error fetching data:", error);
                    alert("Error occurred while fetching data");
                })
                .finally(() => {
                    listItem.remove();
                });
        });

        // Append the request details and cancel button to the list item
        listItem.appendChild(requestDetails);
        listItem.appendChild(cancelButton);

        // Append the list item to the modules body
        modulesBody.appendChild(listItem);
    });
}
function acceptRequest(id, acceptButton, listItem) {
    const originalValue = acceptButton.textContent;
    acceptButton.textContent = "loading...";
    acceptButton.disabled = true;
    fetch(`/api/friends/${id}`, {
        method: "PUT",
        body: JSON.stringify({ status: "Accepted" }),
        headers: { "Content-Type": "application/json" },
    })
        .then((response) => {
            if (response.ok) {
                return console.log("added");
            }
            return response.json().then((body) => {
                throw new Error(body.error || "Error occurred"); // Throw an error with the error message from the response
            });
        })
        .then(() => {
            alert("Success!");
        })
        .catch((error) => {
            alert(error.message);
        })
        .finally(() => {
            listItem.remove();
        });

}
function rejectRequest(id, rejectButton, listItem) {
    console.log("Num " + id)
    const originalValue = rejectButton.textContent;
    rejectButton.textContent = "loading...";
    rejectButton.disabled = true;
    fetch(`/api/friends/${id}`, {
        method: "PUT",
        body: JSON.stringify({ status: "Rejected" }),
        headers: { "Content-Type": "application/json" },
    })
        .then((response) => {
            if (response.ok) {
                return console.log("changed");
            }
            return response.json().then((body) => {
                throw new Error(body.error || "Error occurred"); // Throw an error with the error message from the response
            });
        })
        .then(() => {
            alert("Success!");
        })
        .catch((error) => {
            alert(error.message);
        })
        .finally(() => {
            listItem.remove();
        });

}
function searchResult(modulesBody, searchResult) {
    // Clear the search results
    modulesBody.innerHTML = "";

    // If there are no search results, display a message
    if (!searchResult || searchResult.length === 0) {
        modulesBody.innerHTML = "<p>No results found</p>";
        return;
    }

    // Loop through each search result and create a div with the username and a request button
    searchResult.forEach((result) => {
        const resultDiv = document.createElement("div");
        resultDiv.className = "search-result";

        const username = document.createElement("p");
        username.textContent = `${result.username}`;
        resultDiv.appendChild(username);

        //for request button
        const requestButton = document.createElement("button");
        requestButton.textContent = "Request";
        requestButton.addEventListener("click", (event) => {
            event.preventDefault();
            requestButton.disabled = true;
            const id = `${result.userid}`
            //2 Send http request to fetch data
            fetch(`/api/friends`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    gameid: gameId,
                    received_request: userId,//need to check login
                    sent_request: +id,
                }),
            })
                .then((response) => {
                    return response.json();
                })
                .then((body) => {
                    if (body.error) {
                        return alert(body.error);
                    }
                    //4
                    requestButton.disabled = true;
                    requestButton.textContent = "Requested";
                })
                .catch((error) => {
                    console.error("Error fetching data:", error);
                })
        });
        resultDiv.appendChild(requestButton);

        modulesBody.appendChild(resultDiv);
    });
}
export function sendScoreToDatabase(score) {
    fetch('/api/highscore', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ highscore: score })
    })
        .then(response => response.json())
        .then(data => console.log(data))
        .catch(error => console.error(error))
}


window.addEventListener("DOMContentLoaded", () => {

    //  Friends tab
    const friendsBody = document.getElementById("friends-requests-list");
    const friendsRequestsTab = document.getElementById("received-requests-tab");

    function handleFriendsRequestsTabClick() {
        friendsRequestsTab.classList.add("disabled");
        fetch(`/api/friends?gameid=${gameId}&userid=${userId}&type=friends`)
            .then((response) => response.json())
            .then((body) => {
                if (body.error) {
                    return alert(body.error);
                }
                return displayFriendList(friendsBody, body.data);
            })
            .catch((error) => {
                console.error("Error fetching data:", error);
            })
            .finally(() => {
                friendsRequestsTab.classList.remove("disabled");
            });
    }

    /* ------------------------------------------------------------------- */
    //  Game history
    const gameHistory = document.getElementById("game-history-list");
    function fetchGameHistory() {
        fetch(`/api/allhighscore?gameid=${gameId}&userid=${userId}`)
            .then((response) => response.json())
            .then((body) => {
                if (body.error) {
                    return alert(body.error);
                }
                return displayGameHistory(gameHistory, body.data);
            })
            .catch((error) => {
                console.error("Error fetching data:", error);
            });
    }
    /* -------------------------------------------------------------------------------- */

    //  Received request tab
    const receivedFriendsBody = document.getElementById("received-requests-list");
    const receivedRequestsTab = document.querySelector("#received-requests-tab");
    receivedRequestsTab.addEventListener("click", (event) => {

        event.preventDefault();
        receivedRequestsTab.disabled = true;

        //2 Send http request to fetch data

        fetch(`/api/friends?gameid=${gameId}&userid=${userId}&type=received`)
            .then((response) => {
                return response.json();
            })
            .then((body) => {
                if (body.error) {
                    return alert(body.error);
                }
                //4
                return displayReceivedList(receivedFriendsBody, body.data);
            })
            .catch((error) => {
                console.error("Error fetching data:", error);
            })
            .finally(() => {
                receivedRequestsTab.disabled = false;
            });
    });
    /* ------------------------------------------------------------------------------------------------- */

    //  Sent request tab
    const sentFriendsBody = document.getElementById("sent-requests-list");
    const sentRequestsTab = document.querySelector("#sent-requests-tab");
    sentRequestsTab.addEventListener("click", (event) => {
        event.preventDefault();
        sentRequestsTab.disabled = true;

        //2 Send http request to fetch data
        fetch(`/api/friends?gameid=${gameId}&userid=${userId}&type=sent`)
            .then((response) => {

                return response.json();
            })
            .then((body) => {
                if (body.error) {
                    return alert(body.error);
                }
                //4
                return displaySentList(sentFriendsBody, body.data);
            })
            .catch((error) => {
                console.error("Error fetching data:", error);
            })
            .finally(() => {
                sentRequestsTab.disabled = false;
            });
    });

    /* ----------------------------------------------------------------------------- */
    // search friends tab
    const searchBody = document.getElementById("search-results");
    const searchButton = document.getElementById("search-button");
    searchButton.addEventListener("click", (event) => {
        event.preventDefault();
        const username = document.getElementById("search-input").value;

        //   validate
        if (!username) {
            alert("Please enter a valid input");
            return;
        }
        searchButton.disabled = true;
        console.log("Before fetching")
        //2 Send http request to fetch data
        fetch(`/api/user/${username}`)
            .then((response) => {
                return response.json();
            })
            .then((body) => {
                if (body.error) {
                    return alert(body.error);
                }
                //4
                return searchResult(searchBody, body.data);
            })
            .catch((error) => {
                console.error("Error fetching data:", error);
            })
            .finally(() => {
                searchButton.disabled = false;
            });
    });

    /* ----------------------------------------------------------------------------- */

    Promise.all(fetchGameHistory(), handleFriendsRequestsTabClick());

    if (friendsRequestsTab) {
        friendsRequestsTab.addEventListener("click", handleFriendsRequestsTabClick);
        handleFriendsRequestsTabClick(); // Trigger the click event automatically
    }
});




