// AOS Animation Init
AOS.init({
  duration: 1000,
  easing: "ease-in-out",
  once: true
});

// Contact Form UX
document.querySelector("form").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Thank you! Your message has been sent 🚀");
  this.reset();
});
