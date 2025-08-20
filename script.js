    // Filter functionality
const buttons = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll(".video-card");

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const category = button.getAttribute("data-category");

    cards.forEach(card => {
      card.style.display =
        category === "all" || card.getAttribute("data-category") === category
          ? "block"
          : "none";
    });
  });
});

// Optional: Play video on hover
cards.forEach(card => {
  const video = card.querySelector("video");
  card.addEventListener("mouseenter", () => video.play());
  card.addEventListener("mouseleave", () => video.pause());
});
