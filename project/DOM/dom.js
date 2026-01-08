function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const message = document.getElementById("message");
  const button = document.getElementById("loginBtn");

  if (email && password) {
    message.textContent = "Login Successful";
    message.style.color = "green";
    button.style.backgroundColor = "green";
  } else {
    message.textContent = "Please enter email and password";
    message.style.color = "red";
  }
}
