// Shows one page section and hides the others using display none/block through classes
function showSection(sectionId) {
  const sections = document.querySelectorAll(".page-section");

  sections.forEach((section) => {
    section.classList.remove("active-section");
  });

  document.getElementById(sectionId).classList.add("active-section");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Reads a data- attribute from the clicked button and displays it on the page
function showDataMessage(buttonElement) {
  const message = buttonElement.dataset.message;
  document.getElementById("dataOutput").textContent = message;
}

// Shows or hides the Back to Top button based on scroll position
window.onscroll = function () {
  const backToTopButton = document.getElementById("backToTop");

  if (window.scrollY > 250) {
    backToTopButton.style.display = "block";
  } else {
    backToTopButton.style.display = "none";
  }
};

// Smoothly scrolls the page back to the top
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}
