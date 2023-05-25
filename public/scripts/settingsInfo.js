document.addEventListener("DOMContentLoaded", function() {
  const scriptTag = document.querySelector('script[data-userid]');
  const userid = scriptTag.getAttribute('data-userid');

  // Retrieve the selected theme from the database
  fetch(`/api/settings/background`)
    .then((response) => response.json())
    .then((data) => {
      const selectedTheme = data.background;

      // Apply the initial theme
      const body = document.querySelector("body");
      body.classList.add("theme-" + selectedTheme);

      // Toggle theme based on checkbox state
      const toggleSwitch = document.querySelector("#theme-toggle");
      toggleSwitch.addEventListener("change", () => {
        const theme = toggleSwitch.checked ? "dark" : "light";

        fetch(`/api/settings/background`, {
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
    })
    .catch((error) => {
      console.error("Failed to retrieve user background", error);
    });

  // Retrieve the selected volume from the database
  fetch(`/api/settings/volume`)
    .then((response) => response.json())
    .then((data) => {
      const selectedVolume = data.volume;

      // Set the initial volume
      const volumeSlider = document.querySelector("#volume-slider");
      volumeSlider.value = selectedVolume;

      // Update volume based on slider value
      volumeSlider.addEventListener("change", () => {
        const volume = volumeSlider.value;

        fetch(`/api/settings/volume`, {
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
    })
    .catch((error) => {
      console.error("Failed to retrieve user volume", error);
    });
});
