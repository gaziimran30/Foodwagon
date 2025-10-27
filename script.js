window.addEventListener("scroll", function () {
    let navBar = document.getElementsByTagName("header")[0];
    navBar.classList.toggle("sticky", window.scrollY > 0);
})

const swiper = new Swiper(".swiper", {
    direction: "horizontal",
    loop: true,
    slidesPerView: 1,
    spaceBetween: "20px",
    navigation: {
        nextEl: '.ri-arrow-right-s-line',
        prevEl: '.ri-arrow-left-s-line',
    },
    breakpoints: {
        767: {
            slidesPerView: 5,
            spaceBetween: "20px",
        },
        637: {
            slidesPerView: 2,
            spaceBetween: "20px",
        },
        480: {
            slidesPerView: 1.5,
            spaceBetween: "20px",
        }
    }
})

const swiper_search = new Swiper(".swiper-search", {
    direction: "horizontal",
    loop: true,
    slidesPerView: 2,
    spaceBetween: "20px",
    navigation: {
        nextEl: ".next",
        prevEl: ".prev"
    }, breakpoints: {
        767: {
            slidesPerView: 6,
            spaceBetween: "20px",
        },
        637: {
            slidesPerView: 3,
            spaceBetween: "20px",
        }
    }
})