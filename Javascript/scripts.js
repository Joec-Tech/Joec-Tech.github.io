const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

const typingText = document.getElementById("typingText");

const roles = [
  "Senior Health Data Scientist",
  "Infectious Disease Modeller",
  "Programme Analytics Specialist",
  "Senior Research Associate",
  "Monitoring and Evaluation Analytics Lead"
];

let roleIndex = 0;

function changeRoleText() {
  typingText.textContent = roles[roleIndex];
  roleIndex++;

  if (roleIndex >= roles.length) {
    roleIndex = 0;
  }
}

setInterval(changeRoleText, 2500);

function filterProjects(category) {
  const projects = document.querySelectorAll(".project");

  projects.forEach(project => {
    if (category === "all") {
      project.classList.remove("hidden");
    } else {
      if (project.classList.contains(category)) {
        project.classList.remove("hidden");
      } else {
        project.classList.add("hidden");
      }
    }
  });
}

const year = document.getElementById("year");
year.textContent = new Date().getFullYear();

const allLinks = document.querySelectorAll(".nav-links a");

allLinks.forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("show");
  });
});