// Hire Me button
document.getElementById("hireBtn").addEventListener("click", () => {
  alert("Thanks for showing interest! You can contact me via the form below.");
});

// Smooth scrolling
document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});