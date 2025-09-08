document.getElementById("contactForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("name").value;
  const response = document.getElementById("response");

  response.textContent = `Thank you, ${name}! I will get back to you soon.`;
  response.style.color = "green";

  this.reset();
}); 