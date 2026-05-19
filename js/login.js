// js/login.js
// Handles Authentication and saving user state to localStorage

let activeTab = "employee";

// Handle visual tab switching
function selectLoginTab(role) {
  activeTab = role;

  const tabs = ["employee", "employer", "guest"];
  tabs.forEach((r) => {
    const tabEl = document.getElementById(`tab-${r}`);
    if (!tabEl) return;

    if (r === role) {
      tabEl.className =
        "flex-1 py-2 text-sm font-bold rounded-lg bg-white shadow text-lionix-600 transition-all";
    } else {
      tabEl.className =
        "flex-1 py-2 text-sm font-medium rounded-lg text-slate-500 hover:text-slate-700 transition-all";
    }
  });
}

// Handle Form Submission
function handleLogin(e) {
  e.preventDefault();

  const idInput = document.getElementById("login-id");
  const id = idInput ? idInput.value : "";

  let userName = "";
  let employeeType = "standard";

  // Determine User details based on role and input
  if (activeTab === "employer") {
    userName = "Admin (Employer)";
  } else if (activeTab === "employee") {
    if (id.toLowerCase() === "medbilling@lionix.com") {
      employeeType = "medbilling";
      userName = "Alex (Medical Biller)";
    } else {
      employeeType = "standard";
      userName = id.split("@")[0] || "Employee";
    }
  } else {
    userName = "Guest User";
  }

  // Save to browser memory (localStorage)
  localStorage.setItem("lionix_userRole", activeTab);
  localStorage.setItem("lionix_userName", userName);
  localStorage.setItem("lionix_employeeType", employeeType);

  // Trigger the custom notification modal instead of the browser alert
  if (typeof window.showCustomAlert === "function") {
    window.showCustomAlert(
      "Notification",
      `Logged in successfully as ${userName}`,
      "dashboard.html", // Redirects after clicking OK
    );
  } else {
    // Fallback just in case navbar.js hasn't loaded yet
    alert(`Logged in successfully as ${userName}`);
    window.location.href = "dashboard.html";
  }
}
