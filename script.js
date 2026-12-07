// =====================================
// SELECT ELEMENTS
// =====================================

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");
const header = document.querySelector("header");


// =====================================
// MOBILE MENU
// =====================================

if (menuBtn && navLinks) {

    menuBtn.addEventListener("click", () => {

        navLinks.classList.toggle("active");

        const icon = menuBtn.querySelector("i");

        if (icon) {
            icon.classList.toggle("fa-bars");
            icon.classList.toggle("fa-xmark");
        }

    });

}


// =====================================
// CLOSE MENU AFTER CLICK
// =====================================

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks?.classList.remove("active");

        const icon = menuBtn?.querySelector("i");

        if (icon) {
            icon.classList.add("fa-bars");
            icon.classList.remove("fa-xmark");
        }

    });

});


// =====================================
// STICKY HEADER
// =====================================

window.addEventListener("scroll", () => {

    if (header) {
        header.classList.toggle("sticky", window.scrollY > 50);
    }

});


// =====================================
// ACTIVE NAVIGATION
// =====================================

const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-links a");

function activeNavigation() {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

}

window.addEventListener("scroll", activeNavigation);


// =====================================
// TYPING EFFECT
// =====================================

const words = [
    "Frontend Developer",
    "Web Designer",
    "JavaScript Developer",
    "Responsive Designer"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

const typing = document.getElementById("typing");

function typeEffect() {

    if (!typing) return;

    const currentWord = words[wordIndex];

    if (!deleting) {

        typing.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;

    } else {

        typing.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;

    }

    let speed = deleting ? 50 : 100;

    if (!deleting && charIndex === currentWord.length) {

        deleting = true;
        speed = 1200;

    }

    else if (deleting && charIndex === 0) {

        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        speed = 400;

    }

    setTimeout(typeEffect, speed);

}

typeEffect();


// =====================================
// SCROLL REVEAL ANIMATION
// =====================================

const revealElements = document.querySelectorAll(
    ".about, .education, .skills, .services, .projects, .contact, .service-card, .project-card, .skill-card, .about-img, .about-content, .stat-card"
);

function revealOnScroll() {

    revealElements.forEach(element => {

        const position = element.getBoundingClientRect().top;

        if (position < window.innerHeight - 100) {
            element.classList.add("show");
        }

    });

}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);


// =====================================
// SKILL BAR ANIMATION
// =====================================

const skillBars = document.querySelectorAll(".progress-bar");

function animateSkills() {

    skillBars.forEach(bar => {

        const position = bar.getBoundingClientRect().top;

        if (position < window.innerHeight - 50) {
            bar.classList.add("animate");
        }

    });

}

window.addEventListener("scroll", animateSkills);
window.addEventListener("load", animateSkills);


// =====================================
// PROJECT FILTER
// =====================================

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const filterValue = button.getAttribute("data-filter");

        projectCards.forEach(card => {

            const category = card.getAttribute("data-category");

            if (filterValue === "all" || category === filterValue) {
                card.classList.remove("hide");
            } else {
                card.classList.add("hide");
            }

        });

    });

});


// =====================================
// PROJECT PREVIEW DETAILS
// =====================================

const projectDetails = {

    "Portfolio Website": {

        description:
        "A modern personal portfolio website developed to showcase my skills, education, services and projects. It includes smooth animations and responsive layouts.",

        technologies: [
            "HTML5",
            "CSS3",
            "JavaScript"
        ],

        features: [
            "Modern UI Design",
            "Fully Responsive Layout",
            "Animated Skill Bars",
            "Interactive Navigation",
            "Smooth Scrolling",
            "Social Media Integration"
        ],

        link: "https://muneebahmadportfolio.netlify.app/"

    },


    "Dashboard UI": {

        description:
        "A modern and responsive admin dashboard with a professional interface, organized sections and interactive features.",

        technologies: [
            "HTML5",
            "CSS3",
            "JavaScript"
        ],

        features: [
            "Modern Dashboard Layout",
            "Responsive Admin Panel",
            "Clean User Interface",
            "Interactive Dashboard",
            "Professional Design"
        ],

        username: "admin",

        password: "12345",

        link: "https://dashboard0012.netlify.app/"

    },


    "Landing Page": {

        description:
        "A professional landing page with attractive visuals, modern layouts and responsive design for a smooth user experience.",

        technologies: [
            "HTML5",
            "CSS3",
            "JavaScript"
        ],

        features: [
            "Modern Landing Page",
            "Responsive Layout",
            "Attractive Design",
            "Clean Typography",
            "Mobile Friendly"
        ],

        link: "https://learnhub9.netlify.app/"

    }

};


// =====================================
// PROJECT MODAL ELEMENTS
// =====================================

const previewButtons = document.querySelectorAll(".preview-btn");

const modal = document.querySelector(".project-modal");

const modalClose = document.querySelector(".modal-close");

const modalTitle = document.getElementById("modalTitle");

const modalDescription = document.getElementById("modalDescription");

const modalTechnologies = document.getElementById("modalTechnologies");

const modalFeatures = document.getElementById("modalFeatures");

const modalLink = document.getElementById("modalLink");

const modalUsername = document.getElementById("modalUsername");

const modalPassword = document.getElementById("modalPassword");

const modalCredentials = document.getElementById("modalCredentials");


// =====================================
// PROJECT PREVIEW MODAL
// =====================================

previewButtons.forEach(button => {

    button.addEventListener("click", () => {

        const title = button.dataset.title;

        const project = projectDetails[title];

        if (!project || !modal) return;


        // PROJECT TITLE

        modalTitle.textContent = title;


        // PROJECT DESCRIPTION

        modalDescription.textContent = project.description;


        // TECHNOLOGIES

        modalTechnologies.innerHTML = "";

        project.technologies.forEach(technology => {

            const span = document.createElement("span");

            span.textContent = technology;

            modalTechnologies.appendChild(span);

        });


        // PROJECT FEATURES

        modalFeatures.innerHTML = "";

        project.features.forEach(feature => {

            const li = document.createElement("li");

            li.textContent = feature;

            modalFeatures.appendChild(li);

        });


        // LOGIN CREDENTIALS

        if (
            project.username &&
            project.password &&
            modalCredentials &&
            modalUsername &&
            modalPassword
        ) {

            modalUsername.textContent = project.username;

            modalPassword.textContent = project.password;

            modalCredentials.style.display = "block";

        } else if (modalCredentials) {

            modalCredentials.style.display = "none";

        }


        // LIVE PROJECT BUTTON

        if (project.link) {

            modalLink.href = project.link;

            modalLink.style.display = "inline-flex";

        } else {

            modalLink.removeAttribute("href");

            modalLink.style.display = "none";

        }


        // OPEN MODAL

        modal.classList.add("active");

        document.body.style.overflow = "hidden";

    });

});


// =====================================
// CLOSE PROJECT MODAL
// =====================================

function closeProjectModal() {

    if (!modal) return;

    modal.classList.remove("active");

    document.body.style.overflow = "";

}

if (modalClose) {

    modalClose.addEventListener("click", closeProjectModal);

}

if (modal) {

    modal.addEventListener("click", event => {

        if (event.target === modal) {
            closeProjectModal();
        }

    });

}

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeProjectModal();
    }

});


// =====================================
// DARK / LIGHT MODE
// =====================================

const themeToggle = document.getElementById("themeToggle");

const savedTheme = localStorage.getItem("portfolioTheme");

if (savedTheme === "light") {
    document.body.classList.add("light-theme");
}

function updateThemeIcon() {

    if (!themeToggle) return;

    const icon = themeToggle.querySelector("i");

    if (!icon) return;

    if (document.body.classList.contains("light-theme")) {
        icon.className = "fa-solid fa-moon";
    } else {
        icon.className = "fa-solid fa-sun";
    }

}

updateThemeIcon();

if (themeToggle) {

    themeToggle.addEventListener("click", () => {

        document.body.classList.toggle("light-theme");

        const currentTheme =
            document.body.classList.contains("light-theme")
            ? "light"
            : "dark";

        localStorage.setItem("portfolioTheme", currentTheme);

        updateThemeIcon();

    });

}


// =====================================
// CONTACT FORM VALIDATION
// =====================================

const contactForm = document.querySelector(".contact form");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = contactForm.querySelector('input[type="text"]');

        const email = contactForm.querySelector('input[type="email"]');

        const subject = contactForm.querySelectorAll('input[type="text"]')[1];

        const message = contactForm.querySelector("textarea");

        if (
            !name.value.trim() ||
            !email.value.trim() ||
            !subject.value.trim() ||
            !message.value.trim()
        ) {

            showToast("Please fill all fields!");

            return;

        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email.value.trim())) {

            showToast("Please enter a valid email!");

            return;

        }

        const mailSubject = encodeURIComponent(subject.value);

        const mailBody = encodeURIComponent(
            "Name: " + name.value +
            "\nEmail: " + email.value +
            "\n\nMessage:\n" + message.value
        );

        const mailLink =
            "mailto:mianmuneb000@gmail.com?subject=" +
            mailSubject + "&body=" + mailBody;

        showToast("Opening your email application...");

        window.location.href = mailLink;

        contactForm.reset();

    });

}


// =====================================
// TOAST NOTIFICATION
// =====================================

function showToast(message) {

    let toast = document.getElementById("toast");

    if (!toast) {

        toast = document.createElement("div");

        toast.id = "toast";

        document.body.appendChild(toast);

    }

    toast.textContent = message;

    toast.classList.add("show");

    clearTimeout(toast.timer);

    toast.timer = setTimeout(() => {

        toast.classList.remove("show");

    }, 3000);

}


// =====================================
// SCROLL TO TOP
// =====================================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (!topBtn) return;

    topBtn.style.display =
        window.scrollY > 300 ? "flex" : "none";

});

if (topBtn) {

    topBtn.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


// =====================================
// SCROLL PROGRESS BAR
// =====================================

const scrollProgress = document.getElementById("scrollProgress");

window.addEventListener("scroll", () => {

    if (!scrollProgress) return;

    const totalHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const progress =
        totalHeight > 0
        ? (window.scrollY / totalHeight) * 100
        : 0;

    scrollProgress.style.width = progress + "%";

});


// =====================================
// BUTTON RIPPLE EFFECT
// =====================================

document.querySelectorAll(".btn").forEach(button => {

    button.addEventListener("click", function(event) {

        const circle = document.createElement("span");

        const rect = this.getBoundingClientRect();

        const x = event.clientX - rect.left;

        const y = event.clientY - rect.top;

        circle.style.left = x + "px";

        circle.style.top = y + "px";

        circle.classList.add("ripple");

        this.appendChild(circle);

        setTimeout(() => {
            circle.remove();
        }, 600);

    });

});


// =====================================
// HERO IMAGE HOVER
// =====================================

const heroImage = document.querySelector(".hero-image img");

if (heroImage) {

    heroImage.addEventListener("mouseenter", () => {

        heroImage.style.transform = "scale(1.05) rotate(2deg)";

    });

    heroImage.addEventListener("mouseleave", () => {

        heroImage.style.transform = "scale(1) rotate(0deg)";

    });

}


// =====================================
// STATISTICS COUNTER
// =====================================

const counters = document.querySelectorAll(".counter");

if ("IntersectionObserver" in window) {

    const counterObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                const counter = entry.target;

                const target = Number(counter.getAttribute("data-target"));

                if (!Number.isFinite(target)) return;

                let count = 0;

                const increment = Math.max(1, Math.ceil(target / 100));

                const updateCounter = () => {

                    count += increment;

                    if (count >= target) {

                        counter.textContent = target;

                    } else {

                        counter.textContent = count;

                        requestAnimationFrame(updateCounter);

                    }

                };

                updateCounter();

                counterObserver.unobserve(counter);

            }

        });

    }, {
        threshold: 0.5
    });

    counters.forEach(counter => {
        counterObserver.observe(counter);
    });

}


// =====================================
// COMING SOON
// =====================================

function comingSoon(event) {

    event.preventDefault();

    showToast("🚀 This project is coming soon!");

}


// =====================================
// CURRENT YEAR
// =====================================

const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


// =====================================
// PAGE LOAD
// =====================================

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

    revealOnScroll();

    animateSkills();

});


// =====================================
// CONSOLE MESSAGE
// =====================================

console.log(
    "%c Welcome to Muneeb Ahmad Portfolio! ",
    "background:#38bdf8;color:white;font-size:18px;padding:10px;"
);

console.log("Portfolio successfully loaded!");
