// Wait until DOM is fully loaded
document.addEventListener("DOMContentLoaded", () => {

  const images = document.querySelectorAll(".gallery img");
  const buttons = document.querySelectorAll(".filters button");
  const searchInput = document.getElementById("search");

  const modal = document.getElementById("modal");
  const modalImg = document.getElementById("modal-img");
  const caption = document.getElementById("caption");

  const closeBtn = document.querySelector(".close");
  const nextBtn = document.querySelector(".next");
  const prevBtn = document.querySelector(".prev");

  let currentIndex = 0;
  let activeCategory = "all";
  let searchText = "";
  let filteredImages = [...images];

  images.forEach(img => {
  if (img.complete) {
    img.classList.add("loaded");
  } else {
    img.addEventListener("load", () => {
      img.classList.add("loaded");
    });
  }
});

  // =========================
  // IMAGE CLICK (OPEN MODAL)
  // =========================
  images.forEach((img) => {
    img.addEventListener("click", () => {
      currentIndex = filteredImages.indexOf(img);
      if (currentIndex === -1) currentIndex = 0; // safety
      openModal();
    });
  });

  // =========================
  // MODAL FUNCTIONS
  // =========================
  function openModal() {
    if (filteredImages.length === 0) return;
    showImage();
    modal.classList.add("show");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.classList.remove("show");
    document.body.style.overflow = "auto";
  }

  function showImage() {
    const img = filteredImages[currentIndex];
    if (!img) return;

    modalImg.src = img.src;
    caption.textContent = img.alt || "";
  }

  // =========================
  // NAVIGATION
  // =========================
  nextBtn.addEventListener("click", () => {
    if (filteredImages.length === 0) return;
    currentIndex = (currentIndex + 1) % filteredImages.length;
    showImage();
  });

  prevBtn.addEventListener("click", () => {
    if (filteredImages.length === 0) return;
    currentIndex =
      (currentIndex - 1 + filteredImages.length) % filteredImages.length;
    showImage();
  });

  // =========================
  // CLOSE MODAL
  // =========================
  closeBtn.addEventListener("click", closeModal);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  // =========================
  // KEYBOARD SUPPORT
  // =========================
  document.addEventListener("keydown", (e) => {
    if (!modal.classList.contains("show")) return;

    if (e.key === "ArrowRight") nextBtn.click();
    if (e.key === "ArrowLeft") prevBtn.click();
    if (e.key === "Escape") closeModal();
  });

  // =========================
  // FILTER ENGINE
  // =========================
  function updateGallery() {
    filteredImages = [];

    images.forEach((img) => {
      const category = img.dataset.category || "";

      const matchCategory =
        activeCategory === "all" || category === activeCategory;

      const matchSearch =
        (img.alt || "").toLowerCase().includes(searchText);

      const show = matchCategory && matchSearch;

      // ✅ FIXED DISPLAY LOGIC
      img.classList.toggle("hide", !show);

      if (show) filteredImages.push(img);
    });
  }

  // =========================
  // CATEGORY FILTER
  // =========================
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.category;

      // optional: active button highlight
      buttons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      updateGallery();
    });
  });

  // =========================
  // SEARCH
  // =========================
  searchInput.addEventListener("input", (e) => {
    searchText = e.target.value.toLowerCase();
    updateGallery();
  });

  // =========================
  // INITIAL LOAD
  // =========================
  updateGallery();

});
