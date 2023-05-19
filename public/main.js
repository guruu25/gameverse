function selectGame(gameid) {
    // Storing the selected gameid in localStorage
    localStorage.setItem('gameid', gameid);
    localStorage.setItem("userid", 1);
    if (gameid == 1) {
        window.location.href = '/snake/homepage.html'; // Replace with the actual game page URL

    } else if (gameid == 2) {

    } else if (gameid == 3) {

    } else if (gameid == 4) {

    } else if (gameid == 5) {

    }
}