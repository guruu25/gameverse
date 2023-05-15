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
      console.error("Failed to update user preference", error);
    });
});
