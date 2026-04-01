
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        // Change display from 'none' to 'flex' to show it
        modal.style.display = "flex";
        document.body.style.overflow = "hidden"; // Stop background scrolling
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = "none";
        document.body.style.overflow = "auto"; // Resume background scrolling
    }
}

// Close if user clicks the dark overlay (the section itself)
window.onclick = function (event) {
    if (event.target.classList.contains('modal-hidden')) {
        event.target.style.display = "none";
        document.body.style.overflow = "auto";
    }
}
