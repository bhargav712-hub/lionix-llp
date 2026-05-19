// js/services.js
// Handles displaying the correct services grid based on Authentication State

document.addEventListener("DOMContentLoaded", () => {
  const userRole = localStorage.getItem("lionix_userRole");

  const pubGrid = document.getElementById("services-public");
  const intGrid = document.getElementById("services-internal");
  const title = document.getElementById("services-title");
  const subtitle = document.getElementById("services-subtitle");

  // Check if the user is a logged-in Employee or Employer
  if (userRole === "employee" || userRole === "employer") {
    pubGrid.classList.add("hidden");
    intGrid.classList.remove("hidden");

    title.innerText = "Internal Applications";
    subtitle.innerText = "Quick access to your corporate modules.";

    let apps = [
      {
        name: "Core ERP",
        icon: "fa-database",
        color: "text-blue-500",
        bg: "bg-blue-50",
        border: "border-blue-100",
      },
      {
        name: "Meets App",
        icon: "fa-video",
        color: "text-green-500",
        bg: "bg-green-50",
        border: "border-green-100",
      },
      {
        name: "Bills & Payroll",
        icon: "fa-file-invoice-dollar",
        color: "text-yellow-500",
        bg: "bg-yellow-50",
        border: "border-yellow-100",
      },
      {
        name: "Inventory",
        icon: "fa-boxes",
        color: "text-orange-500",
        bg: "bg-orange-50",
        border: "border-orange-100",
      },
      {
        name: "Support Tickets",
        icon: "fa-headset",
        color: "text-purple-500",
        bg: "bg-purple-50",
        border: "border-purple-100",
      },
    ];

    // Add Admin Controls if they are the Employer
    if (userRole === "employer") {
      apps.push({
        name: "Admin Controls",
        icon: "fa-cogs",
        color: "text-red-500",
        bg: "bg-red-50",
        border: "border-red-100",
      });
    }

    // Generate HTML for Internal Apps
    intGrid.innerHTML = apps
      .map(
        (app) => `
            <div class="bg-white p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all border border-slate-100 text-center cursor-pointer transform hover:-translate-y-2 group" onclick="window.location.href='dashboard.html'">
                <div class="w-20 h-20 mx-auto ${app.bg} rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <i class="fas ${app.icon} text-4xl ${app.color}"></i>
                </div>
                <h4 class="font-bold text-slate-800 text-lg">${app.name}</h4>
                <p class="text-xs text-slate-500 mt-2">Click to access</p>
            </div>
        `,
      )
      .join("");
  } else {
    // They are a Guest or Not Logged in. Show public services.
    pubGrid.classList.remove("hidden");
    intGrid.classList.add("hidden");
    title.innerText = "Our Capabilities";
    subtitle.innerText = "Discover our comprehensive suite of solutions.";
  }
});
