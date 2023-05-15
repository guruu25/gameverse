function displayReceivedList(modulesBody, receivedRequests) {
    // Clear the existing list
    modulesBody.innerHTML = "";

    // Create a new list item for each received request
    receivedRequests.forEach(request => {
        const listItem = document.createElement("li");

        // Create a container div for the request details and buttons
        const container = document.createElement("div");
        container.classList.add("request-container");

        // Create a span to display the username
        const usernameSpan = document.createElement("span");
        usernameSpan.innerText = request.username;

        // Create a tick button to accept the request
        const acceptButton = document.createElement("button");
        acceptButton.innerText = "✔";
        acceptButton.classList.add("accept-button");

        // Add event listener to accept button
        acceptButton.addEventListener("click", () => {
            acceptRequest(request.id);
        });

        // Create a reject button to reject the request
        const rejectButton = document.createElement("button");
        rejectButton.innerText = "X";
        rejectButton.classList.add("reject-button");

        // Add event listener to reject button
        rejectButton.addEventListener("click", () => {
            rejectRequest(request.id);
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

    // Create a new list item for each received request
    sentRequests.forEach(request => {
        // Create a container div for the request details and cancel button
        const listItem = document.createElement("li");
        listItem.classList.add("sent-request-item");

        // Create a span to display the request details
        const requestDetails = document.createElement("span");
        requestDetails.innerText = `${request.username} ${request.status}`;

        // Create a cancel button
        const cancelButton = document.createElement("button");
        cancelButton.innerText = "X";
        cancelButton.classList.add("cancel-button");

        // Add event listener to cancel button
        cancelButton.addEventListener("click", () => {
            // Handle cancel request functionality here
            cancelButton.textContent = "loading...";
            cancelButton.disabled = true;

            fetch(`/api/friends/${request.sent_request}/${request.received_request}`, {
                method: "DELETE",
            })
                .then((response) => {
                    if (response.ok) return {};
                    return response.json();
                })
                .then((body) => {
                    if (body.error) {
                        alert(body.error);
                    } else {
                        modulesBody.removeChild(node);
                        alert("Success!");
                    }
                })
                .finally(() => {
                    cancelButton.textContent = originalValue;
                    cancelButton.disabled = false;
                });

        });

        // Append the request details and cancel button to the list item
        listItem.appendChild(requestDetails);
        listItem.appendChild(cancelButton);

        // Append the list item to the modules body
        modulesBody.appendChild(listItem);
    });
}

function acceptRequest(id) {
    const originalValue = acceptButton.textContent;
    acceptButton.textContent = "loading...";
    acceptButton.disabled = true;
    fetch(`/api/friends/${id}`, {
        method: "PUT",
        body: JSON.stringify({ status: "Accepted" }),
        headers: { "Content-Type": "application/json" },
    })
        .then((response) => {
            if (response.ok) return {};
            return response.json();
        })
        .then((body) => {
            if (body.error) {
                alert(body.error);
            } else alert("Success!");
        })
        .finally(() => {
            acceptButton.textContent = originalValue;
            acceptButton.disabled = false;
        });
};

function rejectRequest(id) {
    const originalValue = rejectButton.textContent;
    rejectButton.textContent = "loading...";
    rejectButton.disabled = true;
    fetch(`/api/friends/${id}`, {
        method: "PUT",
        body: JSON.stringify({ status: "Rejected" }),
        headers: { "Content-Type": "application/json" },
    })
        .then((response) => {
            if (response.ok) return {};
            return response.json();
        })
        .then((body) => {
            if (body.error) {
                alert(body.error);
            } else alert("Success!");
        })
        .finally(() => {
            rejectButton.textContent = originalValue;
            rejectButton.disabled = false;
        });
};
//replace request button with requested (in progress)
function successfullyRequested() {
    const requestDiv = document.getElementById("request");
    requestDiv.removeChild(requestButton);
    const requestedLabel = document.createElement("span");
    requestedLabel.textContent = "Requested";
    requestedLabel.classList.add("requested");
    requestDiv.appendChild(requestedLabel);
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
        username.textContent = result.username;
        resultDiv.appendChild(username);

        //for request button
        const requestButton = document.createElement("button");
        requestButton.textContent = "Request";
        requestButton.addEventListener("click", (event) => {
            event.preventDefault();
            requestButton.disabled = true;

            //2 Send http request to fetch data
            fetch(`/api/friends`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    received_request: userID,//need to check login
                    sent_request: result.id,
                }),
            })
                .then((response) => {
                    if (response.ok) return {};
                    return response.json();
                })
                .then((body) => {
                    if (body.error) {
                        return alert(body.error);
                    }
                    //4
                    return successfullyRequested();
                })
                .catch((error) => {
                    console.error("Error fetching data:", error);
                })
                .finally(() => {
                    sentButton.disabled = false;
                });
        });
        resultDiv.appendChild(requestButton);

        modulesBody.appendChild(resultDiv);
    });
}

//for received button
window.addEventListener("DOMContentLoaded", function () {
    // Get the modules table body
    const modulesBody = document.getElementById("received-requests-list");

    //1 press received button
    const receivedButton = document.getElementById("received-requests-button");
    receivedButton.addEventListener("click", (event) => {
        event.preventDefault();
        receivedButton.disabled = true;

        //2 Send http request to fetch data
        fetch("/api/friends")
            .then((response) => {
                if (response.ok) return {};
                return response.json();
            })
            .then((body) => {
                if (body.error) {
                    return alert(body.error);
                }
                //4
                return displayReceivedList(modulesBody, body);
            })
            .catch((error) => {
                console.error("Error fetching data:", error);
            })
            .finally(() => {
                receivedButton.disabled = false;
            });
    });
});

//for sent button with cancel button
window.addEventListener("DOMContentLoaded", function () {
    // Get the modules table body
    const modulesBody = document.getElementById("sent-requests-list");

    //1 press received button
    const sentButton = document.getElementById("sent-requests-button");
    sentButton.addEventListener("click", (event) => {
        event.preventDefault();
        sentButton.disabled = true;

        //2 Send http request to fetch data
        fetch("/api/friends")
            .then((response) => {
                if (response.ok) return {};
                return response.json();
            })
            .then((body) => {
                if (body.error) {
                    return alert(body.error);
                }
                //4
                return displayReceivedList(modulesBody, body);
            })
            .catch((error) => {
                console.error("Error fetching data:", error);
            })
            .finally(() => {
                sentButton.disabled = false;
            });
    });
});

//for friends search bar
window.addEventListener("DOMContentLoaded", function () {
    // Get the modules table body
    const modulesBody = document.getElementById("search-results");
    const username = document.getElementById("search-input").value;

    //1 press received button
    const searchButton = document.getElementById("search-button");
    searchButton.addEventListener("click", (event) => {
        event.preventDefault();
        searchButton.disabled = true;

        //2 Send http request to fetch data
        fetch(`/api/user/${username}`)
            .then((response) => {
                if (response.ok) return {};
                return response.json();
            })
            .then((body) => {
                if (body.error) {
                    return alert(body.error);
                }
                //4
                return searchResult(modulesBody, body);
            })
            .catch((error) => {
                console.error("Error fetching data:", error);
            })
            .finally(() => {
                sentButton.disabled = false;
            });
    });
});


