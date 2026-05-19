// js/navbar.js
// Handles dynamic loading of Navbar, Footer, and Global Widgets (Chat/Call/Alert Modals)

document.addEventListener("DOMContentLoaded", () => {
  // 1. Load Navbar
  const navbarContainer = document.getElementById("navbar");
  if (navbarContainer) {
    fetch("components/navbar.html")
      .then((response) => response.text())
      .then((data) => {
        navbarContainer.innerHTML = data;

        // Attach Mobile Menu Toggle Logic after it loads
        const btn = document.getElementById("mobile-menu-btn");
        const menu = document.getElementById("mobile-menu");
        if (btn && menu) {
          btn.addEventListener("click", () => {
            menu.classList.toggle("hidden");
          });
        }
      })
      .catch((err) => console.error("Error loading navbar: ", err));
  }

  // 2. Load Footer and Widgets
  const footerContainer = document.getElementById("footer");
  if (footerContainer) {
    fetch("components/footer.html")
      .then((response) => response.text())
      .then((data) => {
        footerContainer.innerHTML = data;
      })
      .catch((err) => console.error("Error loading footer: ", err));
  }
});

// =========================================
// GLOBAL SUPPORT WIDGETS LOGIC (Chat & Call)
// =========================================

// Attached to `window` so inline onclick attributes in the dynamically loaded HTML can trigger them
window.openChat = function () {
  const overlay = document.getElementById("modal-overlay");
  const chatModal = document.getElementById("chat-modal");
  const callModal = document.getElementById("call-modal");
  const alertModal = document.getElementById("alert-modal");

  if (!overlay) return;

  overlay.classList.remove("hidden");
  overlay.classList.add("flex");

  // Small delay to allow flex to apply before animating opacity
  setTimeout(() => {
    overlay.classList.remove("opacity-0");

    if (callModal) {
      callModal.classList.add("hidden");
      callModal.classList.remove("flex", "flex-col");
      callModal.classList.add("translate-y-10");
      callModal.classList.remove("translate-y-0");
    }

    if (alertModal) {
      alertModal.classList.add("hidden");
      alertModal.classList.remove("animate-modal-pop");
    }

    if (chatModal) {
      chatModal.classList.remove("hidden");
      chatModal.classList.add("flex", "flex-col");
      setTimeout(() => {
        chatModal.classList.remove("translate-y-10");
        chatModal.classList.add("translate-y-0");
      }, 10);
    }
  }, 10);
};

window.openContactModal = function () {
  const overlay = document.getElementById("modal-overlay");
  const chatModal = document.getElementById("chat-modal");
  const callModal = document.getElementById("call-modal");
  const alertModal = document.getElementById("alert-modal");

  if (!overlay) return;

  overlay.classList.remove("hidden");
  overlay.classList.add("flex");

  setTimeout(() => {
    overlay.classList.remove("opacity-0");

    if (chatModal) {
      chatModal.classList.add("hidden");
      chatModal.classList.remove("flex", "flex-col");
      chatModal.classList.add("translate-y-10");
      chatModal.classList.remove("translate-y-0");
    }

    if (alertModal) {
      alertModal.classList.add("hidden");
      alertModal.classList.remove("animate-modal-pop");
    }

    if (callModal) {
      callModal.classList.remove("hidden");
      callModal.classList.add("flex", "flex-col");
      setTimeout(() => {
        callModal.classList.remove("translate-y-10");
        callModal.classList.add("translate-y-0");
      }, 10);
    }
  }, 10);
};

window.closeModal = function () {
  const overlay = document.getElementById("modal-overlay");
  const chatModal = document.getElementById("chat-modal");
  const callModal = document.getElementById("call-modal");
  const alertModal = document.getElementById("alert-modal");

  if (!overlay) return;

  overlay.classList.add("opacity-0");

  if (chatModal) {
    chatModal.classList.remove("translate-y-0");
    chatModal.classList.add("translate-y-10");
  }
  if (callModal) {
    callModal.classList.remove("translate-y-0");
    callModal.classList.add("translate-y-10");
  }
  if (alertModal) {
    alertModal.classList.remove("animate-modal-pop");
    alertModal.classList.add("translate-y-10");
  }

  setTimeout(() => {
    overlay.classList.remove("flex");
    overlay.classList.add("hidden");
    if (chatModal) {
      chatModal.classList.add("hidden");
      chatModal.classList.remove("flex", "flex-col");
    }
    if (callModal) {
      callModal.classList.add("hidden");
      callModal.classList.remove("flex", "flex-col");
    }
    if (alertModal) {
      alertModal.classList.add("hidden");
      alertModal.classList.remove("translate-y-10");
    }
  }, 300);
};

window.sendChat = function () {
  const input = document.getElementById("chat-input");
  if (!input) return;

  const msg = input.value.trim();
  if (!msg) return;

  const chatBox = document.getElementById("chat-messages");

  // Create User Message HTML (matching the structure with floats/clears)
  chatBox.innerHTML += `<div class="bg-lionix-600 text-white p-3 rounded-2xl rounded-tr-none shadow-sm text-sm self-end max-w-[80%] inline-block float-right clear-both mb-4">${msg}</div><div class="clear-both"></div>`;

  // Reset Input and Scroll to bottom
  input.value = "";
  chatBox.scrollTop = chatBox.scrollHeight;

  // Simulate Bot Response with typing delay
  setTimeout(() => {
    chatBox.innerHTML += `<div class="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm text-sm border border-slate-100 self-start max-w-[80%] inline-block clear-both mb-4">Our team is currently busy, but we have received: "${msg}". A representative will connect shortly.</div><div class="clear-both"></div>`;
    chatBox.scrollTop = chatBox.scrollHeight;
  }, 1000);
};

// Listen for "Enter" key press inside the dynamically loaded chat input
document.addEventListener("keypress", function (e) {
  if (
    e.key === "Enter" &&
    document.activeElement &&
    document.activeElement.id === "chat-input"
  ) {
    window.sendChat();
  }
});

// =========================================
// CUSTOM NOTIFICATION / SYSTEM ALERT LOGIC
// =========================================
window.showCustomAlert = function (title, message, redirectUrl = null) {
  const overlay = document.getElementById("modal-overlay");
  const alertModal = document.getElementById("alert-modal");

  if (!overlay || !alertModal) {
    console.error(
      "Custom alert elements missing. Ensure footer.html is loaded.",
    );
    return;
  }

  // Set alert descriptive text content dynamically
  const titleEl = document.getElementById("alert-title");
  const msgEl = document.getElementById("alert-msg");
  if (titleEl) titleEl.innerText = title;
  if (msgEl) msgEl.innerText = message;

  // Set action execution sequence on Alert confirmation button click
  const okBtn = document.getElementById("alert-ok-btn");
  if (okBtn) {
    okBtn.onclick = function () {
      window.closeModal();
      if (redirectUrl) {
        // Delay execution to let slide-out transition complete cleanly
        setTimeout(() => {
          window.location.href = redirectUrl;
        }, 300);
      }
    };
  }

  // Reveal screen container overlay frame layout
  overlay.classList.remove("hidden");
  overlay.classList.add("flex");

  // Cleanly push neighboring active component stacks out of view
  document.getElementById("chat-modal")?.classList.add("hidden");
  document.getElementById("call-modal")?.classList.add("hidden");

  // Animate elements visibility parameters gracefully
  setTimeout(() => {
    overlay.classList.remove("opacity-0");
    alertModal.classList.remove("hidden");
    alertModal.classList.add("animate-modal-pop");
  }, 10);
};
// Paste this at the bottom of js/dashboard.js (or js/main.js)
document.getElementById("logout-btn").addEventListener("click", (e) => {
  e.preventDefault(); // Prevents page from jumping

  // 1. Clear saved session data from browser memory
  localStorage.removeItem("lionix_userRole");
  localStorage.removeItem("lionix_userName");
  localStorage.removeItem("lionix_employeeType");

  // 2. Trigger the custom popup modal
  if (typeof window.showCustomAlert === "function") {
    window.showCustomAlert(
      "Notification",
      "Logged out securely.",
      "index.html", // Redirects to home page after clicking OK
    );
  } else {
    // Fallback if navbar.js hasn't loaded fully
    alert("Logged out securely.");
    window.location.href = "index.html";
  }
});
