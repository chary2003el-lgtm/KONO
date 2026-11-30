const slides = Array.from(document.querySelectorAll(".media-slide"));
const indicators = Array.from(document.querySelectorAll(".media-indicator"));
const counter = document.querySelector(".media-counter");
const previousButton = document.querySelector("[data-media-previous]");
const nextButton = document.querySelector("[data-media-next]");
const mediaImages = Array.from(document.querySelectorAll(".media-image"));

let currentIndex = 0;

mediaImages.forEach((image) => {
  const markPortraitImage = () => {
    image.classList.toggle("is-portrait", image.naturalHeight > image.naturalWidth);
  };

  if (image.complete) {
    markPortraitImage();
  } else {
    image.addEventListener("load", markPortraitImage, { once: true });
  }
});

function showSlide(index) {
  currentIndex = (index + slides.length) % slides.length;

  slides.forEach((slide, slideIndex) => {
    const isCurrent = slideIndex === currentIndex;
    slide.hidden = !isCurrent;
    slide.setAttribute("aria-hidden", String(!isCurrent));
    indicators[slideIndex].setAttribute("aria-current", String(isCurrent));
  });

  counter.textContent = `Imagen ${currentIndex + 1} de ${slides.length}`;
}

previousButton.addEventListener("click", () => showSlide(currentIndex - 1));
nextButton.addEventListener("click", () => showSlide(currentIndex + 1));

indicators.forEach((indicator) => {
  indicator.addEventListener("click", () => {
    showSlide(Number(indicator.dataset.mediaIndex));
  });
});
