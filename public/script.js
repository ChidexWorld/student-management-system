// ===== FILE: public/script.js (NEW - FOR MODALS) =====
function showModal(modalId) {
  document.getElementById(modalId).style.display = "block";
}

function hideModal(modalId) {
  document.getElementById(modalId).style.display = "none";
}

// Close modal when clicking outside
window.onclick = function (event) {
  const modals = document.getElementsByClassName("modal");
  for (let modal of modals) {
    if (event.target == modal) {
      modal.style.display = "none";
    }
  }
};

// Confirm delete
function confirmDelete(message) {
  return confirm(message || "Are you sure you want to delete this?");
}
