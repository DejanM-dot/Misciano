document.addEventListener('DOMContentLoaded', () => {
  const deliveryDate = document.getElementById('delivery-date');
  if (!deliveryDate) return;

  const lang = document.documentElement.lang || 'fr';

  const translations = {
    fr: 'En Stock',
    en: 'In Stock',
    es: 'En Stock',
    de: 'Auf Lager',
    it: 'Disponibile',
    ru: 'В наличии',
  };

  const inStockText = translations[lang] || translations['fr'];

  const inStockSpan = document.createElement('span');
  inStockSpan.style.color = 'green';
  inStockSpan.style.fontWeight = 'bold'; // Make it bold
  inStockSpan.textContent = inStockText;
  deliveryDate.prepend(inStockSpan);
});

// window.SwymCallbacks = window.SwymCallbacks || [];
// window.SwymCallbacks.push(function() {
//   console.log("✅ Swym loaded and ready");

//   const interval = setInterval(function () {
//     const firstSlide = document.querySelector('.slick-slide[data-slick-index="0"]');
//     const secondSlide = document.querySelector('.slick-slide[data-slick-index="1"]');
//     const firstWishlistBtn = firstSlide?.querySelector('#swym-atw-button-container');

//     if (firstSlide && secondSlide && firstWishlistBtn) {
//       console.log("✅ Wishlist button found in first image");

//       // Remove any existing wishlist button in second image
//       const existingBtnInSecond = secondSlide.querySelector('#swym-atw-button-container');
//       if (existingBtnInSecond) {
//         existingBtnInSecond.remove();
//         console.log("⚠️ Existing wishlist button in second image removed");
//       }

//       // Move the actual button instead of cloning
//       const wrapper = document.createElement('div');
//       wrapper.classList.add('wishlist-top-right');
//       wrapper.appendChild(firstWishlistBtn); // move it, don't clone

//       const mediaContainer = secondSlide.querySelector('.product__media');
//       if (mediaContainer) {
//         mediaContainer.style.position = 'relative';
//         mediaContainer.appendChild(wrapper);
//         console.log("✅ Wishlist button injected on second image");
//       }

//       clearInterval(interval);
//     } else {
//       console.log("⏳ Waiting for image slides or wishlist button...");
//     }
//   }, 500);
// });




window.SwymCallbacks = window.SwymCallbacks || [];
window.SwymCallbacks.push(function () {
  console.log("✅ Swym loaded and ready");

  function moveWishlistToCorrectSlide() {
    const activeSlides = document.querySelectorAll('.slick-slide.slick-active');
    const wishlistBtn = document.querySelector('#swym-atw-button-container');

    if (!wishlistBtn || activeSlides.length === 0) {
      console.log("⏳ Waiting for wishlist button or active slides...");
      return;
    }

    // Choose slide based on how many are active
    const targetSlide = activeSlides.length >= 2 ? activeSlides[1] : activeSlides[0];

    if (!targetSlide) {
      console.log("⚠️ No valid target slide found");
      return;
    }

    // Remove existing icon inside target (if any)
    const existingInTarget = targetSlide.querySelector('#swym-atw-button-container');
    if (existingInTarget) {
      existingInTarget.remove();
    }

    // Create wrapper and move the actual button
    const wrapper = document.createElement('div');
    wrapper.classList.add('wishlist-top-right');
    wrapper.appendChild(wishlistBtn);

    const mediaContainer = targetSlide.querySelector('.product__media');
    if (mediaContainer) {
      mediaContainer.style.position = 'relative';
      mediaContainer.appendChild(wrapper);
      console.log("✅ Wishlist button moved to correct slide");
    }
  }

  // Initial setup
  const interval = setInterval(() => {
    const wishlistBtn = document.querySelector('#swym-atw-button-container');
    const activeSlides = document.querySelectorAll('.slick-slide.slick-active');
    if (wishlistBtn && activeSlides.length > 0) {
      moveWishlistToCorrectSlide();
      clearInterval(interval);
    }
  }, 500);

  // Update on every slider movement
  $(document).on('afterChange', '.slick-slider', function () {
    console.log("🔄 Slider changed");
    moveWishlistToCorrectSlide();
  });
});