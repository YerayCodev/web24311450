const modal = document.getElementById("videoModal");
const modalIframe = document.getElementById("modalIframe");
const closeModal = document.querySelector(".close-modal");
const buttons = document.querySelectorAll(".view-combat-btn");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const videoId = button.getAttribute("data-video");
        modalIframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1`;
        modal.style.display = "block";
    });
});

closeModal.addEventListener("click", () => {
    modal.style.display = "none";
    modalIframe.src = "";
});

window.addEventListener("click", (event) => {
    if (event.target === modal) {
        modal.style.display = "none";
        modalIframe.src = "";
    }
});