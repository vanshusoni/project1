// ===============================
// MOBILE NAVBAR
// ===============================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        navLinks.classList.toggle("show");

        const icon = menuToggle.querySelector("i");

        if (navLinks.classList.contains("show")) {
            icon.classList.replace("fa-bars", "fa-xmark");
        } else {
            icon.classList.replace("fa-xmark", "fa-bars");
        }

    });

}


// Close menu after clicking a link

document.querySelectorAll(".nav-links a").forEach(function (link) {

    link.addEventListener("click", function () {

        if (navLinks) {
            navLinks.classList.remove("show");
        }

        const icon = menuToggle?.querySelector("i");

        if (icon) {
            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");
        }

    });

});


// ===============================
// HERO IMAGE SLIDER
// ===============================

const hero = document.querySelector(".hero");

const heroImages = [
    "images/hero1.jpg",
    "images/hero2.jpg",
    "images/hero3.jpg"
];

let currentSlide = 0;

if (hero) {

    hero.style.transition = "background-image 0.8s ease-in-out";

    function changeHeroImage() {

        currentSlide++;

        if (currentSlide >= heroImages.length) {
            currentSlide = 0;
        }

        hero.style.backgroundImage =
            "linear-gradient(90deg, rgba(8,35,22,0.94), rgba(8,35,22,0.55), rgba(8,35,22,0.15)), url('" +
            heroImages[currentSlide] + "')";

    }

    setInterval(changeHeroImage, 5000);

}


// ===============================
// HEADER SCROLL EFFECT
// ===============================

window.addEventListener("scroll", function () {

    const header = document.querySelector(".header");

    if (header) {

        if (window.scrollY > 50) {
            header.style.boxShadow = "0 5px 25px rgba(0,0,0,0.12)";
        } else {
            header.style.boxShadow = "0 3px 20px rgba(0,0,0,0.06)";
        }

    }

});


// ===============================
// SCROLL REVEAL ANIMATION
// ===============================

const revealElements = document.querySelectorAll(
    ".service-card, .why-card, .intro-content, .intro-image"
);

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.15
    });

    revealElements.forEach(function (element) {

        element.classList.add("reveal");

        observer.observe(element);

    });

}
// ==================================
// MOBILE NAVIGATION
// ==================================

const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

if (menuBtn && navMenu) {
    menuBtn.addEventListener("click", () => {
        navMenu.classList.toggle("active");

        const icon = menuBtn.querySelector("i");

        if (icon) {
            icon.classList.toggle("fa-bars");
            icon.classList.toggle("fa-xmark");
        }
    });

    navMenu.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("active");

            const icon = menuBtn.querySelector("i");

            if (icon) {
                icon.classList.add("fa-bars");
                icon.classList.remove("fa-xmark");
            }
        });
    });
}


// ==================================
// HOME PAGE HERO SLIDER
// ==================================

const heroImages = [
    "images/hero1.jpg",
    "images/hero2.jpg",
    "images/hero3.jpg"
];

let heroIndex = 0;

const heroSection = document.querySelector(".hero");

if (heroSection) {
    setInterval(() => {
        heroIndex = (heroIndex + 1) % heroImages.length;

        heroSection.style.backgroundImage =
            `linear-gradient(rgba(10,35,23,0.65), rgba(10,35,23,0.65)), url('${heroImages[heroIndex]}')`;

    }, 5000);
}


// ==================================
// HEADER SCROLL EFFECT
// ==================================

window.addEventListener("scroll", () => {
    const header = document.querySelector(".header");

    if (header) {
        header.classList.toggle("scrolled", window.scrollY > 50);
    }
});


// ==================================
// REVEAL ANIMATION
// ==================================

const revealElements = document.querySelectorAll(
    ".service-card, .why-card, .mission-card, .approach-card, .benefit-item, .service-detail-card, .process-card"
);

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.12
    });

    revealElements.forEach(element => {
        element.classList.add("reveal");
        observer.observe(element);
    });

}


// ==================================
// GALLERY CATEGORY FILTER
// ==================================

const galleryFilters = document.querySelectorAll(".gallery-filter");
const galleryItems = document.querySelectorAll(".gallery-item");

galleryFilters.forEach(button => {

    button.addEventListener("click", () => {

        galleryFilters.forEach(filter => {
            filter.classList.remove("active");
        });

        button.classList.add("active");

        const selectedCategory = button.dataset.filter;

        galleryItems.forEach(item => {

            const itemCategory = item.dataset.category;

            if (
                selectedCategory === "all" ||
                selectedCategory === itemCategory
            ) {
                item.classList.remove("hide-item");
                item.classList.remove("show-item");

                void item.offsetWidth;

                item.classList.add("show-item");

            } else {
                item.classList.add("hide-item");
                item.classList.remove("show-item");
            }

        });

    });

});


// ==================================
// GALLERY IMAGE LIGHTBOX
// ==================================

const galleryLightbox = document.getElementById("galleryLightbox");
const lightboxImage = document.getElementById("lightboxImage");

const lightboxClose = document.getElementById("lightboxClose");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");

let currentImageIndex = 0;

function getVisibleGalleryImages() {

    return Array.from(galleryItems)
        .filter(item => !item.classList.contains("hide-item"))
        .map(item => item.querySelector("img"))
        .filter(img => img !== null);

}


function openLightbox(index) {

    const visibleImages = getVisibleGalleryImages();

    if (!visibleImages.length || !galleryLightbox || !lightboxImage) {
        return;
    }

    currentImageIndex = index;

    lightboxImage.src = visibleImages[currentImageIndex].src;
    lightboxImage.alt = visibleImages[currentImageIndex].alt;

    galleryLightbox.classList.add("active");

    document.body.style.overflow = "hidden";
}


function closeLightbox() {

    if (!galleryLightbox) return;

    galleryLightbox.classList.remove("active");

    document.body.style.overflow = "";

}


function changeLightboxImage(direction) {

    const visibleImages = getVisibleGalleryImages();

    if (!visibleImages.length || !lightboxImage) return;

    currentImageIndex =
        (currentImageIndex + direction + visibleImages.length) %
        visibleImages.length;

    lightboxImage.src = visibleImages[currentImageIndex].src;
    lightboxImage.alt = visibleImages[currentImageIndex].alt;

}


// Open gallery image

galleryItems.forEach(item => {

    const viewButton = item.querySelector(".gallery-view");

    item.addEventListener("click", () => {

        const visibleImages = getVisibleGalleryImages();

        const clickedImage = item.querySelector("img");

        const index = visibleImages.indexOf(clickedImage);

        if (index !== -1) {
            openLightbox(index);
        }

    });

    if (viewButton) {
        viewButton.addEventListener("click", event => {
            event.stopPropagation();
        });
    }

});


// Close popup

if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
}


// Previous image

if (lightboxPrev) {
    lightboxPrev.addEventListener("click", () => {
        changeLightboxImage(-1);
    });
}


// Next image

if (lightboxNext) {
    lightboxNext.addEventListener("click", () => {
        changeLightboxImage(1);
    });
}


// Close when clicking outside image

if (galleryLightbox) {

    galleryLightbox.addEventListener("click", event => {

        if (event.target === galleryLightbox) {
            closeLightbox();
        }

    });

}


// Keyboard controls

document.addEventListener("keydown", event => {

    if (!galleryLightbox || !galleryLightbox.classList.contains("active")) {
        return;
    }

    if (event.key === "Escape") {
        closeLightbox();
    }

    if (event.key === "ArrowRight") {
        changeLightboxImage(1);
    }

    if (event.key === "ArrowLeft") {
        changeLightboxImage(-1);
    }

});


// ==================================
// FOOTER YEAR
// ==================================

const footerYear = document.querySelector(".footer-bottom p");

if (footerYear) {
    footerYear.innerHTML =
        `© ${new Date().getFullYear()} Chetak Pest Control Service. All Rights Reserved.`;
}
// =====================================
// CHETAK PEST CONTROL - JAVASCRIPT
// =====================================

// Mobile Navigation
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
        menuToggle.classList.toggle("active");
    });
}

// Close mobile menu after clicking a link
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks?.classList.remove("active");
        menuToggle?.classList.remove("active");
    });
});

// Home Hero Slider
const hero = document.querySelector(".hero");

if (hero) {
    const heroImages = [
        "images/hero1.jpg",
        "images/hero2.jpg",
        "images/hero3.jpg"
    ];

    let currentImage = 0;

    hero.style.backgroundImage = `url('${heroImages[0]}')`;

    setInterval(() => {
        currentImage = (currentImage + 1) % heroImages.length;
        hero.style.backgroundImage =
            `url('${heroImages[currentImage]}')`;
    }, 5000);
}

// Header Scroll Effect
window.addEventListener("scroll", () => {
    const header = document.querySelector(".header");

    if (header) {
        header.classList.toggle("scrolled", window.scrollY > 50);
    }
});

// Reveal Animation
const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealElements.forEach(element => observer.observe(element));
} else {
    revealElements.forEach(element => element.classList.add("visible"));
}

// Gallery Filter
const filterButtons = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".gallery-item");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        const filter = button.dataset.filter;

        galleryItems.forEach(item => {
            const category = item.dataset.category;

            item.style.display =
                filter === "all" || category === filter
                    ? "block"
                    : "none";
        });
    });
});

// Gallery Lightbox
const galleryImages = Array.from(
    document.querySelectorAll(".gallery-item img")
);

let lightboxIndex = 0;

function openLightbox(index) {
    const lightbox = document.querySelector(".lightbox");

    if (!lightbox || !galleryImages[index]) return;

    lightboxIndex = index;

    const lightboxImage = lightbox.querySelector("img");
    if (lightboxImage) {
        lightboxImage.src = galleryImages[index].src;
    }

    lightbox.classList.add("active");
}

function changeLightboxImage(direction) {
    if (!galleryImages.length) return;

    lightboxIndex =
        (lightboxIndex + direction + galleryImages.length) %
        galleryImages.length;

    const lightbox = document.querySelector(".lightbox");
    const image = lightbox?.querySelector("img");

    if (image) image.src = galleryImages[lightboxIndex].src;
}

galleryItems.forEach((item, index) => {
    item.addEventListener("click", () => openLightbox(index));
});

document.querySelector(".lightbox-close")?.addEventListener("click", () => {
    document.querySelector(".lightbox")?.classList.remove("active");
});

document.querySelector(".lightbox-prev")?.addEventListener("click", () => {
    changeLightboxImage(-1);
});

document.querySelector(".lightbox-next")?.addEventListener("click", () => {
    changeLightboxImage(1);
});

document.querySelector(".lightbox")?.addEventListener("click", event => {
    if (event.target.classList.contains("lightbox")) {
        event.currentTarget.classList.remove("active");
    }
});

document.addEventListener("keydown", event => {
    const lightbox = document.querySelector(".lightbox");

    if (!lightbox?.classList.contains("active")) return;

    if (event.key === "Escape") {
        lightbox.classList.remove("active");
    }

    if (event.key === "ArrowRight") changeLightboxImage(1);
    if (event.key === "ArrowLeft") changeLightboxImage(-1);
});

// WhatsApp Contact Form
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("name")?.value.trim();
        const phone = document.getElementById("phone")?.value.trim();
        const email = document.getElementById("email")?.value.trim();
        const pest = document.getElementById("pest")?.value;
        const property = document.getElementById("property")?.value;
        const location = document.getElementById("location")?.value.trim();
        const description = document.getElementById("description")?.value.trim();

        if (!name || !phone || !pest || !property || !location || !description) {
            alert("Please fill in all required fields.");
            return;
        }

        if (!/^[6-9]\d{9}$/.test(phone)) {
            alert("Please enter a valid 10-digit mobile number.");
            return;
        }

        const whatsappNumber = "918502830758";

        const message =
`Hello Chetak Pest Control,

I want to enquire about your services.

Name: ${name}
Phone: ${phone}
Email: ${email || "Not provided"}
Pest Problem: ${pest}
Property Type: ${property}
Location: ${location}

Description:
${description}

Please contact me regarding this enquiry.

Thank you.`;

        const whatsappURL =
            "https://wa.me/" + whatsappNumber +
            "?text=" + encodeURIComponent(message);

        window.open(whatsappURL, "_blank");
    });
}

// Automatic Footer Year
document.querySelectorAll(".footer-year").forEach(element => {
    element.textContent = new Date().getFullYear();
});