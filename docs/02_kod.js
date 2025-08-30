// Flip
document.querySelectorAll(".flip-btn, .flip-btn-back").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    const flipCard = e.target.closest(".flip-card");
    flipCard.classList.toggle("show-back");
  });
});
