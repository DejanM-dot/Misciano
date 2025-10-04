$(document).ready(function() { 

  // Only add click listener to links that have child links
  $('.accordion-link').on('click', function(e) {
    var $this = $(this);
    var $childLinks = $this.next('.child-links');

    // Log the clicked item for debugging
    console.log("Clicked: ", $this.text());

    // Close other open child links (optional, if you want only one accordion item open at a time)
    $('.child-links').not($childLinks).slideUp();

    // Toggle the clicked item's child links
    $childLinks.stop(true, true).slideToggle();

    // Prevent default behavior if it's a link
    e.preventDefault();
  });


// Function to initialize the slider
function initializeSlider() {
  if ($(window).width() <= 989) { 
    if (!$('.custom-announcement').hasClass('slick-initialized')) { 
      $('.custom-announcement').slick({
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 0, // Set to 0 for continuous smooth scrolling
        speed: 5000, // Adjust speed for smooth scrolling
        cssEase: 'linear', // Linear easing for smooth effect
        infinite: true,
        arrows: false // Optional: hides navigation arrows
      });
    }
  } else {
    if ($('.custom-announcement').hasClass('slick-initialized')) {
      $('.custom-announcement').slick('unslick'); // Destroy the slider
    }
  }
}

// Run the function on document ready
$(document).ready(function () {
  initializeSlider();
});

// Run the function on window resize
$(window).resize(function () {
  initializeSlider();
});


$('.slide-menu-image').slick({
  infinite: false, // Disable infinite scrolling
  slidesToShow: 4, // Show 4 slides at a time
  slidesToScroll: 1, // Scroll 1 slide at a time
  variableWidth: true // Correct camelCase property name
});


   $(".sustainability__img-block__item__text-wrapper").click(function () {
    $(this).closest(".sustainability__img-block__item").find(".sustainability__img-block__container__overlay").css('display','block');
  });

  $(".sustainability__img-block__container__overlay__close").click(function () {
    $(this).closest(".sustainability__img-block__container__overlay").css('display','none');
  });

  $('.image-with-text-slider').slick({
infinite: true,
  slidesToShow: 3,
  slidesToScroll: 1,
  speed: 800, // Increase speed for smoother transition
  cssEase: 'cubic-bezier(0.25, 1, 0.5, 1)', // More natural easing
  swipeToSlide: true, // Allow smooth swiping
  touchThreshold: 10, // Improves touch responsiveness
  waitForAnimate: false, // Prevents lag between slides
     arrows: false,
    responsive: [ 
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1
      }
    } 
  ]
});

  $(".accordion-head").click(function () {
    let content = $(this).next(".accordion-content");

    if (content.hasClass("active")) {
        content.removeClass("active").css("max-height", "0");
        $(this).removeClass("open"); // Remove open class from accordion head
    } else {
        $(".accordion-content").removeClass("active").css("max-height", "0");
        $(".accordion-head").removeClass("open"); // Remove open class from all headers

        content.addClass("active").css("max-height", content.prop("scrollHeight") + "px");
        $(this).addClass("open"); // Add open class to clicked accordion head
    }
});

  $(document).on('click','.big-desktop-only', function() {
  $('.store-select').toggleClass('store-select--show');
});
  $(document).on('click','.store-select__close', function() {
    $('.store-select__options').removeClass('store-select__options--show');
  $('.store-select').removeClass('store-select--show');   
});
   $(document).on('click','.store-select__btn', function() {
     $(this).toggleClass('store-select__btn--active');
   $('.store-select__options').toggleClass('store-select__options--show');
});
   $('.store-select').removeClass('store-select--show');

  $(document).on('click', function(event) {
  if (!$(event.target).closest('.store-select, .big-desktop-only').length) {
    $('.store-select').removeClass('store-select--show');
  }
});


    $(".template-index .dark_logo").hide();
    $(".template-index .white_logo").show();

    $(".new-mega-menu .dropdown").hover(
      function () {
        // On hover, show dark logo and hide white logo
        $(".template-index .white_logo").hide();
        $(".template-index .dark_logo").show();
      },
      function () {
        // On hover out, show white logo and hide dark logo again
        $(".template-index .white_logo").show();
        $(".template-index .dark_logo").hide();
      }
    );


  $('.menu-drawer__menu-item').click(function(event){
      $(this).find('.svg-wrapper svg').toggleClass('rotating');
      $(this).next('.heightTransiton').toggleClass('heightHundred');
      });

// $('.js-recentPdpBlock').slick({
//   infinite: false,
//   slidesToShow: 6,
//   slidesToScroll: 1,
//   dots: false,
//   arrows: true,  // Enable arrows
//   prevArrow: '<button class="slick-prev custom-arrow prev-arrow"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" width="40" height="40"><path d="m24.5 39.068 4.3-4.38-14.5-14.6 14.5-14.5-4.3-4.4-14.6 14.6-4.4 4.3 4.4 4.4 14.6 14.6z"></path></svg></button>',
//   nextArrow: '<button class="slick-next custom-arrow next-arrow"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" width="40" height="40"><path d="m15.5 0.932-4.3 4.38 14.5 14.6-14.5 14.5 4.3 4.4 14.6-14.6 4.4-4.3-4.4-4.4-14.6-14.6z"></path></svg></button>',
//   responsive: [
//     {
//       breakpoint: 1200,
//       settings: {
//         slidesToShow: 4, // Adjusts for mobile
//         slidesToScroll: 1
//       }
//     },
//     {
//       breakpoint: 1024,
//       settings: {
//         slidesToShow: 3, // Adjusts for mobile
//         slidesToScroll: 1
//       }
//     },
//     {
//       breakpoint: 768,
//       settings: {
//         slidesToShow: 2, // Adjusts for mobile
//         slidesToScroll: 1
//       }
//     }
//   ]
// });

  const initSlickIfNeeded = () => {
    const slider = $('.js-recentPdpBlock');
    const productCount = slider.find('.c-product').length;
    const windowWidth = $(window).width();

    if ((productCount > 6 || windowWidth <= 1200) && !slider.hasClass('slick-initialized')) {
        // Initialize Slick if more than 6 products OR if screen width <= 1200px
        slider.slick({
            infinite: false,
            slidesToShow: windowWidth > 1200 ? 6 : (windowWidth > 1024 ? 4 : (windowWidth > 768 ? 3 : 2)),
            slidesToScroll: 1,
            dots: false,
            arrows: true,
            prevArrow: '<button class="slick-prev custom-arrow prev-arrow"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" width="40" height="40"><path d="m24.5 39.068 4.3-4.38-14.5-14.6 14.5-14.5-4.3-4.4-14.6 14.6-4.4 4.3 4.4 4.4 14.6 14.6z"></path></svg></button>',
            nextArrow: '<button class="slick-next custom-arrow next-arrow"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" width="40" height="40"><path d="m15.5 0.932-4.3 4.38 14.5 14.6-14.5 14.5 4.3 4.4 14.6-14.6 4.4-4.3-4.4-4.4-14.6-14.6z"></path></svg></button>',
            responsive: [
                { breakpoint: 1200, settings: { slidesToShow: 4, slidesToScroll: 1 } },
                { breakpoint: 1024, settings: { slidesToShow: 3, slidesToScroll: 1 } },
                { breakpoint: 768, settings: { slidesToShow: 2, slidesToScroll: 1 } }
            ]
        });
    } else if (productCount <= 6 && windowWidth > 1200 && slider.hasClass('slick-initialized')) {
        // Destroy Slick if there are 6 or fewer products AND window width is greater than 1200px
        slider.slick('unslick');
    }
};

// Observe dynamic changes in the DOM
const observer = new MutationObserver(() => {
    initSlickIfNeeded();
});

// Start observing when the document is ready
$(document).ready(() => {
    initSlickIfNeeded();
    observer.observe(document.body, { childList: true, subtree: true });

    // Reinitialize on resize
    $(window).on('resize', function () {
        initSlickIfNeeded();
    });
});


// const initSlickIfNeeded = () => {
//     const slider = $('.js-recentPdpBlock');
//     const productCount = slider.find('.c-product').length; // Count products

//     if (productCount > 6 && !slider.hasClass('slick-initialized')) {
//         slider.slick({
//             infinite: false,
//             slidesToShow: 6,
//             slidesToScroll: 1,
//             dots: false,
//             arrows: true,
//             prevArrow: '<button class="slick-prev custom-arrow prev-arrow"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" width="40" height="40"><path d="m24.5 39.068 4.3-4.38-14.5-14.6 14.5-14.5-4.3-4.4-14.6 14.6-4.4 4.3 4.4 4.4 14.6 14.6z"></path></svg></button>',
//             nextArrow: '<button class="slick-next custom-arrow next-arrow"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" width="40" height="40"><path d="m15.5 0.932-4.3 4.38 14.5 14.6-14.5 14.5 4.3 4.4 14.6-14.6 4.4-4.3-4.4-4.4-14.6-14.6z"></path></svg></button>',
//             responsive: [
//                 { breakpoint: 1200, settings: { slidesToShow: 4, slidesToScroll: 1 } },
//                 { breakpoint: 1024, settings: { slidesToShow: 3, slidesToScroll: 1 } },
//                 { breakpoint: 768, settings: { slidesToShow: 2, slidesToScroll: 1 } }
//             ]
//         });
//     }
// };

// // Observe dynamic changes in the DOM
// const observer = new MutationObserver(() => {
//     initSlickIfNeeded();
// });

// // Start observing when the document is ready
// $(document).ready(() => {
//     initSlickIfNeeded();
//     observer.observe(document.body, { childList: true, subtree: true });
// });

  /**********/
const checkAndInitSlick = setInterval(() => {
    if ($('.product-grid.related_grid').length > 0) {
        clearInterval(checkAndInitSlick); // Stop checking once found
        $('.product-grid.related_grid').slick({
            infinite: false,
            slidesToShow: 6,
            slidesToScroll: 1,
            dots: false,
            arrows: true,
            prevArrow: '<button class="slick-prev custom-arrow prev-arrow"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" width="40" height="40"><path d="m24.5 39.068 4.3-4.38-14.5-14.6 14.5-14.5-4.3-4.4-14.6 14.6-4.4 4.3 4.4 4.4 14.6 14.6z"></path></svg></button>',
            nextArrow: '<button class="slick-next custom-arrow next-arrow"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" width="40" height="40"><path d="m15.5 0.932-4.3 4.38 14.5 14.6-14.5 14.5 4.3 4.4 14.6-14.6 4.4-4.3-4.4-4.4-14.6-14.6z"></path></svg></button>',
            responsive: [
                { breakpoint: 1200, settings: { slidesToShow: 4, slidesToScroll: 1 } },
                { breakpoint: 1024, settings: { slidesToShow: 3, slidesToScroll: 1 } },
                { breakpoint: 768, settings: { slidesToShow: 2, slidesToScroll: 1 } }
            ]
        });
    }
}, 500); // Check every 500ms
setTimeout(() => {
    $('.product-grid.related_grid').slick('refresh');
}, 1000);


  // $(".show-more-btn").click(function () {
  //     var description = $(".collection-hero__description");

  //     if (description.hasClass("expanded")) {
  //       description.removeClass("expanded");
  //       $(this).text("LIRE MOINS");
  //     } else {
  //       description.addClass("expanded");
  //       $(this).text("EN SAVOIR PLUS");
  //     }
  //   });
  $(document).on('click','.show-more-btn',function(){
    $('.show_less.more_cnt_here').hide();
    $('.show_more.less_cnt_here').show();
  });
  $(document).on('click','.show-less-btn',function(){
    $('.show_less.more_cnt_here').show();
    $('.show_more.less_cnt_here').hide();
  });
  
});




document.addEventListener("DOMContentLoaded", function () {
  function setupFooterAccordion() {
    const footerBlocks = document.querySelectorAll(".footer-block");

    footerBlocks.forEach((block) => {
      const heading = block.querySelector(".footer-block__heading");
      const content = block.querySelector(".footer-block__details-content");

      if (!heading || !content) return; // Ensure elements exist

      content.style.overflow = "hidden"; // Prevent content overflow
      content.style.transition = "max-height 0.3s ease-out, padding 0.3s ease-out";

      if (window.innerWidth <= 768) {
        content.style.maxHeight = "0px"; // Keep collapsed by default
        content.style.paddingTop = "0px";
        content.style.paddingBottom = "0px";

        heading.style.cursor = "pointer";

        heading.addEventListener("click", function () {
          const isActive = block.classList.contains("active");

          // Close all accordions first
          footerBlocks.forEach((item) => {
            const itemContent = item.querySelector(".footer-block__details-content");
            if (itemContent) {
              item.classList.remove("active");
              itemContent.style.maxHeight = "0px";
              itemContent.style.paddingTop = "0px";
              itemContent.style.paddingBottom = "0px";
            }
          });

          // Toggle the clicked one
          if (!isActive) {
            block.classList.add("active");
            content.style.maxHeight = content.scrollHeight + "px"; // Expand dynamically
            content.style.paddingTop = "0px"; 
          }
        });
      } else {
        content.style.maxHeight = "none"; // Keep open on desktop
        content.style.paddingTop = "";
        content.style.paddingBottom = "";
      }
    });
  }

  setupFooterAccordion();
  window.addEventListener("resize", setupFooterAccordion); // Recheck on resize
});

document.addEventListener("DOMContentLoaded", function () {
  const counters = document.querySelectorAll(".sustainability__goals__blocks__counters__value");

  counters.forEach(counter => {
    const updateCount = () => {
      const target = +counter.getAttribute("data-count");
      const count = +counter.innerText;
      const increment = target / 80; // Adjust speed by changing this value

      if (count < target) {
        counter.innerText = Math.ceil(count + increment);
        setTimeout(updateCount, 30);
      } else {
        counter.innerText = target;
      }
    };

    counter.innerText = "0";
    updateCount();
  });
});

$(document).on('click','.close-drawer',function(){
    var thiss= $(this);
    thiss.parents('.mobile-facets__disclosure').removeClass('menu-opening'); 
    setTimeout(function(){
      thiss.parents('.mobile-facets__disclosure').removeAttr('open'); 
    },500)
})

 
  
   $(document).ready(function() {
    // Get the current URL
    var currentUrl = window.location.href;

    // Loop through each link and compare the href with the current URL
    $('.custom-color-swatch a').each(function() {
      var linkUrl = $(this).attr('href'); 
      // If the link's href matches the current URL, add the 'active' class
      if (currentUrl === linkUrl) {
        $(this).addClass('active');
      }
    });


     //menu on hover
    function toggleDropdown() {
        if ($(window).width() > 989) {
            $("li").hover(
                function () {
                    $(this).find("details").attr("open", true);
                },
                function () {
                    $(this).find("details").removeAttr("open");
                }
            );
        } else {
            $("li").off("mouseenter mouseleave"); // Remove hover event for smaller screens
        }
    }

    toggleDropdown(); // Run on page load

    $(window).resize(function () {
        toggleDropdown(); // Re-check on window resize
    });
 

  });

document.addEventListener("DOMContentLoaded", function() {
    const popupOverlay = document.getElementById("popupOverlay");
    const togglePopup = document.querySelector(".toggle-popup");
    const closeBtn = document.querySelector(".close-btn22");

    togglePopup.addEventListener("click", function() {
      popupOverlay.style.display = "flex";  // Show popup
    });

    closeBtn.addEventListener("click", function() {
      popupOverlay.style.display = "none";  // Hide popup
    });

    // Close popup when clicking outside content
    popupOverlay.addEventListener("click", function(event) {
      if (event.target === popupOverlay) {
        popupOverlay.style.display = "none";
      }
    });
  });

//product page delivery date
const deliveryText = {
  'fr': "Date d'expédition estimée",
  'en': "Estimated shipping date",
  'de': "Voraussichtliches Versanddatum",
  'es': "Fecha estimada de envío",
  'it': "Data di spedizione stimata",
  'ru': "Предполагаемая дата отправки"
}
function getBusinessDate(startDate, daysToAdd) {
  let date = new Date(startDate);
  while (daysToAdd > 0) {
    date.setDate(date.getDate() + 1);
    const day = date.getDay();
    if (day !== 0 && day !== 6) { // Skip Sunday (0) and Saturday (6)
      daysToAdd--;
    }
  }
  return date;
}

function formatDate(date) {
  const locale = document.documentElement.lang || 'en';
  return date.toLocaleDateString(locale, {
    day: '2-digit',
    month: 'short',
  }); // Example: "16 avr."
}

function showEstimatedDelivery() {
  
  const locale = document.documentElement.lang || 'en';
  const text = deliveryText[locale] || deliveryText['en'];
  const today = new Date();
  const startDate = getBusinessDate(today, 2);
  const endDate = getBusinessDate(today, 3);
  const formattedStart = formatDate(startDate);
  const formattedEnd = formatDate(endDate);

  const deliveryElement = document.getElementById("delivery-date");
  if (deliveryElement) {
    deliveryElement.textContent = `${text}: ${formattedStart} - ${formattedEnd}`;
    // deliveryElement.textContent = `Date d'expédition estimée: ${formattedStart} - ${formattedEnd}`;
  } else {
    console.warn("Element with ID 'delivery-date' not found in the DOM.");
  }
}

// Ensure it runs after DOM is fully loaded
document.addEventListener("DOMContentLoaded", function () {
  showEstimatedDelivery();
});

