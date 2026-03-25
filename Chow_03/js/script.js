window.addEventListener("scroll", function () {
    const popupOverlay = document.querySelector(".popup-overlay");

    if (window.scrollY > 600) {
        popupOverlay.style.display = "flex";
        console.log("Rick Rolled!");
    } else {
        popupOverlay.style.display = "none";
    }
});

// Close button logic
const closeButton = document.getElementById("closePopup");
const popupOverlay = document.querySelector(".popup-overlay");

closeButton.addEventListener("click", () => {
    popupOverlay.style.display = "none";
    console.log("Popup closed.");
});
