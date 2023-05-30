document.addEventListener("DOMContentLoaded", function() {
  const selectedTheme = getSelectedTheme();
  applyTheme(selectedTheme);

  const toggleSwitch = document.querySelector("#theme-toggle");
  if (toggleSwitch) {
    toggleSwitch.addEventListener("change", () => {
      const theme = toggleSwitch.checked ? "dark" : "light";
      applyTheme(theme);
      saveSelectedTheme(theme);
      updateThemePreference(theme);
    });
  }

  const selectedVolume = getSelectedVolume();
  setVolume(selectedVolume);

  const volumeSlider = document.querySelector("#volume-slider");
  if (volumeSlider) {
    volumeSlider.addEventListener("change", () => {
      const volume = volumeSlider.value;
      setVolume(volume);
      saveSelectedVolume(volume);
      updateVolumePreference(volume);
    });
  }

  const deleteButton = document.querySelector("#delete-btn");
  deleteButton.addEventListener("click", () => {
    deleteSettings();
    deleteServerSettings();
  });

  function getSelectedTheme() {
    const theme = localStorage.getItem("selectedTheme");
    return theme ? theme : "light";
  }

  function applyTheme(theme) {
    const body = document.querySelector("body");
    body.classList.remove("theme-light", "theme-dark");
    body.classList.add("theme-" + theme);

    const toggleSwitch = document.querySelector("#theme-toggle");
    if (toggleSwitch) {
      toggleSwitch.checked = theme === "dark";
    }

    saveSelectedTheme(theme);
  }

  function saveSelectedTheme(theme) {
    localStorage.setItem("selectedTheme", theme);
  }

  function updateThemePreference(theme) {
    getUserIdFromLocalStorage().then(userid => {
      if (userid) {
        fetch("api/settings/background", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ background: theme })
        })
          .then(response => {
            if (response.ok) {
              console.log("Theme preference updated successfully");
            } else {
              console.error("Failed to update theme preference");
            }
          })
          .catch(error => {
            console.error("Failed to update theme preference", error);
          });
      } else {
        console.log("User not logged in, temporary theme preference saved");
      }
    });
  }

  function getSelectedVolume() {
    const volume = localStorage.getItem("selectedVolume");
    return volume ? volume : 50;
  }

  function setVolume(volume) {
    const volumeSlider = document.querySelector("#volume-slider");
    if (volumeSlider) {
      volumeSlider.value = volume;
    }
  }

  function saveSelectedVolume(volume) {
    localStorage.setItem("selectedVolume", volume);
  }

  function updateVolumePreference(volume) {
    getUserIdFromLocalStorage().then(userid => {
      if (userid) {
        fetch("api/settings/volume", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ volume })
        })
          .then(response => {
            if (response.ok) {
              console.log("Volume preference updated successfully");
            } else {
              console.error("Failed to update volume preference");
            }
          })
          .catch(error => {
            console.error("Failed to update volume preference", error);
          });
      } else {
        console.log("User not logged in, temporary volume preference saved");
      }
    });
  }

  function deleteSettings() {
    if (confirm("Are you sure you want to delete your settings? This action cannot be undone.")) {
      localStorage.removeItem("selectedTheme");
      localStorage.removeItem("selectedVolume");
      alert("Settings deleted successfully");
    }
  }

  function deleteServerSettings() {
    getUserIdFromLocalStorage().then(userid => {
      if (userid) {
        fetch("api/settings", {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json"
          }
        })
          .then(response => {
            if (response.ok) {
              console.log("User settings deleted successfully");
            } else {
              console.error("Failed to delete user settings");
            }
          })
          .catch(error => {
            console.error("Failed to delete user settings", error);
          });
      }
    });
  }

  function getUserIdFromLocalStorage() {
    return new Promise(resolve => {
      const userid = localStorage.getItem("userid");
      resolve(userid);
    });
  }
});
