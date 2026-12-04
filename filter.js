// Project filter (v0.3)
// Shows only the projects whose data-category matches the chosen chip.

const filter = document.querySelector("#filter");
const projects = document.querySelectorAll(".project");
const count = document.querySelector("#filter-count");
const resetButton = document.querySelector("#filter-reset");

function showProjects(category) {
  let shown = 0;

  for (const project of projects) {
    const matches = category === "all" || project.dataset.category === category;
    project.hidden = !matches;
    if (matches) {
      shown = shown + 1;
    }
  }

  // Tell visitors what changed (role="status" reads it out to screen readers)
  if (category === "all") {
    count.textContent = `Showing all ${projects.length} projects`;
    resetButton.hidden = true;
  } else {
    count.textContent = `Showing ${shown} of ${projects.length} projects`;
    resetButton.hidden = false;
  }
}

// "change" happens whenever a different chip is chosen, by mouse or keyboard
filter.addEventListener("change", (event) => {
  showProjects(event.target.value);
});

// "Show all projects" does the same as choosing the "All projects" chip
resetButton.addEventListener("click", () => {
  document.querySelector("#filter-all").checked = true;
  showProjects("all");
});
