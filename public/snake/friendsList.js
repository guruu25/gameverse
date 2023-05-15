function displayReceivedList(modulesBody, receivedRequests) {
    // Clear the existing list
    modulesBody.innerHTML = "";

    // Create a new list item for each received request
    receivedRequests.forEach(request => {
        const listItem = document.createElement("li");
        listItem.innerText = `${request.username}`;
        modulesBody.appendChild(listItem);
    });
}

function displaySentList(modulesBody, sentRequests) {
    // Clear the existing list
    modulesBody.innerHTML = "";

    // Create a new list item for each received request
    sentRequests.forEach(request => {
        const listItem = document.createElement("li");
        listItem.innerText = `${request.username} ${request.status}`;
        modulesBody.appendChild(listItem);
    });
}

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

//for sent button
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


//need to add cancel (delete), {accept and reject} update