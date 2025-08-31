// Scroll to section

function scrollToSection(id) {

  document.getElementById(id).scrollIntoView({ behavior: 'smooth' });

}

// Simple form submission

function sendMessage(event) {

  event.preventDefault();

  let name = document.getElementById("name").value;

  let email = document.getElementById("email").value;

  let message = document.getElementById("message").value;

  if (name && email && message) {

    document.getElementById("response").innerText = "✅ Thank you! Your message has been sent.";

    document.getElementById("response").style.color = "green";

    // clear form

    document.querySelector("form").reset();

  } else {

    document.getElementById("response").innerText = "❌ Please fill all fields.";

    document.getElementById("response").style.color = "red";

  }

}