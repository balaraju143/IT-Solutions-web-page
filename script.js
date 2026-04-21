function signup() {
  let email = document.getElementById("signupEmail").value;
  let password = document.getElementById("signupPassword").value;

  localStorage.setItem("email", email);
  localStorage.setItem("password", password);

  alert("Signup Success");
  window.location.href = "login.html";
}

function login() {
  let email = document.getElementById("loginEmail")?.value || document.getElementById("email")?.value;
  let password = document.getElementById("loginPassword")?.value || document.getElementById("password")?.value;

  if (email === localStorage.getItem("email") &&
      password === localStorage.getItem("password")) {
    alert("Login Success");
    window.location.href = "index.html";
  } else {
    alert("Invalid Login");
  }
}