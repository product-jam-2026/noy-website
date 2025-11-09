// Run setup functions
setupSkillsToggle();

function setupSkillsToggle() {
  // Find elements for the toggle
  const toggleButton = document.querySelector("#toggle-skills");
  const skillsList = document.querySelector("#skills-list");

  // Only run if both toggle elements exist on this page
  if (toggleButton && skillsList) {
    
    // Add the click event listener
    toggleButton.addEventListener("click", () => {
      // Use classList.toggle to add/remove the 'visible' class
      skillsList.classList.toggle("visible");

      if (skillsList.classList.contains("visible")) {
        toggleButton.textContent = "Hide Skills";
      } else {
        toggleButton.textContent = "Show Skills";
      }
    });
  }
}