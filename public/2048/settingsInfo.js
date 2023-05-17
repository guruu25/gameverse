//background
const toggleSwitch = document.querySelector("#theme-toggle");

toggleSwitch.addEventListener("change", () => {
  const theme = toggleSwitch.checked ? "dark" : "light";

  fetch(`/api/user/${userId}/background`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ background: theme }),
  })
    .then((response) => response.json())
    .then(() => {
      // Update the UI to reflect the user's preference
      document.documentElement.setAttribute("data-theme", theme);
    })
    .catch((error) => {
      console.error("Failed to update user background", error);
    });
});

//Volume
const volumeSlider = document.querySelector("#volume-slider");

volumeSlider.addEventListener("change", () => {
  const volume = volumeSlider.value;

  fetch(`/api/user/${userId}/volume`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ volume }),
  })
    .then((response) => response.json())
    .then(() => {
      // Update the UI to reflect the user's preference
      // Additional code to update volume UI if needed
    })
    .catch((error) => {
      console.error("Failed to update user volume", error);
    });
});
