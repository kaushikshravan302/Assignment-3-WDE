// ========== Registration Form Validation ==========
function validateRegister() {
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value;
  let confirm = document.getElementById("confirm").value;

  // Name validation
  if (name === "") {
    alert("Please enter your name.");
    return false;
  }
  if (name.length < 3) {
    alert("Name must be at least 3 characters long.");
    return false;
  }

  // Email validation (basic pattern)
  let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    alert("Please enter a valid email address.");
    return false;
  }

  // Password validation
  if (password.length < 6) {
    alert("Password must be at least 6 characters long.");
    return false;
  }

  // Confirm password
  if (password !== confirm) {
    alert("Passwords do not match.");
    return false;
  }

  alert("Registration successful!");
  return true; // Allow form submission
}

// ========== Login Form Validation ==========
function validateLogin() {
  let email = document.getElementById("loginEmail").value.trim();
  let password = document.getElementById("loginPassword").value;

  if (email === "" || password === "") {
    alert("Please fill in all fields.");
    return false;
  }

  let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    alert("Please enter a valid email address.");
    return false;
  }

  alert("Login successful!");
  return true;
}
