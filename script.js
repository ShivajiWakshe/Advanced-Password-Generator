const passwordInput = document.getElementById("password");
const eyeBtn = document.getElementById("eyeBtn");
const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");
const historyBtn = document.getElementById("historyBtn");
const strengthBar = document.getElementById("strengthBar");

const historyModal = document.getElementById("historyModal");
const historyList = document.getElementById("historyList");
const closeHistory = document.getElementById("closeHistory");
const clearHistoryBtn = document.getElementById("clearHistoryBtn");
const toast = document.getElementById("toast");

/* 👁 Show / Hide */
eyeBtn.onclick = () => {
  if (passwordInput.type === "password") {
    passwordInput.type = "text";
    eyeBtn.textContent = "🙈";
  } else {
    passwordInput.type = "password";
    eyeBtn.textContent = "👁";
  }
};

/* Strength Check */
function checkStrength(pwd) {
  let strength = 0;
  if (pwd.length >= 8) strength++;
  if (/[A-Z]/.test(pwd)) strength++;
  if (/[0-9]/.test(pwd)) strength++;
  if (/[^A-Za-z0-9]/.test(pwd)) strength++;

  const colors = ["red", "orange", "yellow", "lime"];
  strengthBar.style.width = strength * 25 + "%";
  strengthBar.style.background = colors[strength - 1] || "transparent";
}

/* Generate Password */
generateBtn.onclick = () => {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";
  let pass = "";

  for (let i = 0; i < 12; i++) {
    pass += chars[Math.floor(Math.random() * chars.length)];
  }

  passwordInput.value = pass;
  checkStrength(pass);
  saveHistory(pass);

  showToast("Password Generated ✔");
};

/* Copy */
copyBtn.onclick = () => {
  navigator.clipboard.writeText(passwordInput.value);
  showToast("Password Copied ✔");
};

/* Save Manual Password */
passwordInput.addEventListener("input", () => {
  checkStrength(passwordInput.value);
});

passwordInput.addEventListener("blur", () => {
  if (passwordInput.value) saveHistory(passwordInput.value);
});

/* HISTORY LOGIC */
function saveHistory(password) {
  const history = JSON.parse(localStorage.getItem("passHistory")) || [];
  history.unshift({
    password,
    time: new Date().toLocaleTimeString()
  });
  localStorage.setItem("passHistory", JSON.stringify(history));
}

historyBtn.onclick = () => {
  historyModal.style.display = "flex";
  renderHistory();
};

closeHistory.onclick = () => {
  historyModal.style.display = "none";
};

function renderHistory() {
  historyList.innerHTML = "";
  const history = JSON.parse(localStorage.getItem("passHistory")) || [];
  history.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.password} (${item.time})`;
    historyList.appendChild(li);
  });
}

/* CLEAR HISTORY */
clearHistoryBtn.onclick = () => {
  localStorage.removeItem("passHistory");  // Clear storage
  historyList.innerHTML = "";              // Clear UI
  showToast("History cleared successfully ✔"); // Show popup
};

/* TOAST FUNCTION */
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2000);
}
