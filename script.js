
document.addEventListener("DOMContentLoaded", () => {
  // Automatic copyright year
  document.querySelectorAll(".current-year").forEach((element) => {
    element.textContent = new Date().getFullYear();
  });

  const startupScreen = document.getElementById("startup-screen");
  const welcomeScreen = document.getElementById("welcome-screen");
  const homeScreen = document.getElementById("site-home");
  const enterButton = document.getElementById("enter-site");

  // Safety check: do not leave the homepage hidden if an element is missing.
  if (!startupScreen || !welcomeScreen || !homeScreen || !enterButton) {
    if (homeScreen) {
      homeScreen.hidden = false;
    }
    return;
  }

  // Startup logo stays on screen for approximately 2.7 seconds.
  window.setTimeout(() => {
    startupScreen.classList.add("is-leaving");

    // Wait for the fade-out before showing the welcome screen.
    window.setTimeout(() => {
      startupScreen.hidden = true;
      welcomeScreen.hidden = false;
    }, 1000);

  }, 4500);

  // Open the original homepage when ENTER is clicked.
  enterButton.addEventListener("click", () => {
    welcomeScreen.hidden = true;
    homeScreen.hidden = false;

    document.body.classList.remove("intro-active");

    window.scrollTo({
      top: 0,
      behavior: "auto"
    });
  });
});
