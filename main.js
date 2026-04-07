// ===================== SELECT ELEMENTS =====================
var form = document.querySelector("form");
var username = document.querySelector("#username");
var userEmail = document.querySelector("#user-email");
var userPassword = document.querySelector("#password");
var successMessage = document.querySelector(".success");

// ===================== LOCAL STORAGE =====================
let users = JSON.parse(localStorage.getItem("users")) || [];

// ===================== REGEX =====================
var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
var nameRegex = /^[A-Za-z\s]{3,}$/;
var passwordRegex = /^.{8,}$/;

// ===================== VALIDATION HELPERS =====================
function showError(element, message) {
  var errorSpan = element.parentElement.querySelector(".error-message");
  if (errorSpan) errorSpan.innerText = message;
  if (successMessage) successMessage.innerText = "";
}

function clearError(element) {
  var errorSpan = element.parentElement.querySelector(".error-message");
  if (errorSpan) errorSpan.innerText = "";
}

function showSuccess(message) {
  if (successMessage) {
    successMessage.style.color = "lightgreen";
    successMessage.innerText = message;
  }
}

// ===================== SIGN UP PAGE =====================
if (form && username) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var nameValue = username.value.trim();
    var emailValue = userEmail.value.trim();
    var passwordValue = userPassword.value.trim();

    clearError(userEmail);
    clearError(userPassword);

    if (!nameRegex.test(nameValue)) {
      showError(username, "Name must be at least 3 letters.");
      return;
    }

    if (!emailRegex.test(emailValue)) {
      showError(userEmail, "Invalid email format.");
      return;
    }

    if (!passwordRegex.test(passwordValue)) {
      showError(userPassword, "Password must be at least 8 characters.");
      return;
    }

    var userExists = users.some((u) => u.email === emailValue);
    if (userExists) {
      showError(userEmail, "Email already exists.");
      return;
    }

    users.push({
      name: nameValue,
      email: emailValue,
      password: passwordValue,
    });
    localStorage.setItem("users", JSON.stringify(users));

    showSuccess("✅ Registration successful! Redirecting...");
    setTimeout(() => {
      window.location.href = "index.html";
    }, 1000);
  });
}

// ===================== LOGIN PAGE =====================
if (form && !username) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var emailValue = userEmail.value.trim();
    var passwordValue = userPassword.value.trim();

    clearError(userEmail);
    clearError(userPassword);

    if (emailValue === "" || passwordValue === "") {
      showError(userEmail, "All fields are required");
      return;
    }

    var currentUser = users.find(
      (u) => u.email === emailValue && u.password === passwordValue
    );

    if (currentUser) {
      localStorage.setItem("sessionUser", currentUser.name);
      showSuccess("✅ Login successful! Redirecting...");
      setTimeout(() => {
        window.location.href = "home.html";
      }, 1000);
    } else {
      showError(userEmail, "Invalid email or password.");
    }
  });
}

// ===================== HOME PAGE =====================
var welcomeMsg = document.querySelector("#welcomeMsg");
var logoutBtn = document.querySelector("#logoutBtn");

if (welcomeMsg) {
  var currentUser = localStorage.getItem("sessionUser");
  if (!currentUser) {
    window.location.href = "index.html";
  } else {
    welcomeMsg.textContent = `Welcome, ${currentUser}!`;
  }
}

if (logoutBtn) {
  logoutBtn.addEventListener("click", function () {
    localStorage.removeItem("sessionUser");
    window.location.href = "index.html";
  });
}
