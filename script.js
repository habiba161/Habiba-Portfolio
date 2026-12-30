// ==========================================
// PROJECT INFORMATION
// ==========================================

const projects = {

    campuspark: {

        title: "CampusPark+",

        description:
            "CampusPark+ is a smart university parking " +
            "system developed as a capstone project at " +
            "the University of Doha for Science and " +
            "Technology. The platform combines mobile " +
            "parking reservations, license plate recognition, " +
            "occupancy prediction, and an administrative " +
            "dashboard.",

        images: [
            "images/CampusPark Mobile App.png",
            "images/AdminDashboard1.png",
            "images/AdminDashboard2.png",
            "images/CampusPark+Logo.png"
        ],

        video: "RufgbCkBR2w",

        features: [

            "Led and coordinated a multidisciplinary capstone team.",

            "Developed the mobile application using React Native.",

            "Implemented parking reservation and cancellation workflows.",

            "Integrated FastAPI backend services and REST APIs.",

            "Managed PostgreSQL data through Supabase.",

            "Integrated license plate recognition and parking occupancy predictions.",

            "Developed administrative dashboard features for managing parking operations.",

            "Collaborated with industry partners throughout the project."

        ]

    },

    u17: {

        title: "U17 International Cup",

        description:
            "A full-stack football tournament management " +
            "application developed independently during " +
            "my internship at Al Kass Sports Channel. " +
            "The application centralizes tournament records, " +
            "team management, match events, player lineups, " +
            "and standings.",

        images: [
            "images/U17 1.png"
        ],

        features: [

            "Designed and developed the complete web application independently.",

            "Built responsive interfaces using HTML, CSS, and JavaScript.",

            "Developed backend functionality using Python and Flask.",

            "Designed and managed PostgreSQL relational databases.",

            "Implemented database operations using SQLAlchemy.",

            "Developed interactive drag-and-drop football lineups.",

            "Implemented match event tracking for goals, cards, and substitutions.",

            "Automated tournament standings calculations.",

            "Developed team, player, tournament, and match management features."

        ]

    }

};


// ==========================================
// COPYRIGHT YEAR
// ==========================================

const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}


// ==========================================
// MOBILE NAVIGATION
// ==========================================

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");

const navbar = document.querySelector(".navbar");


function closeMenu() {

    navLinks.classList.remove("open");

    menuToggle.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.setAttribute(
        "aria-label",
        "Open navigation"
    );

}


menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.classList.toggle("active", isOpen);

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
    );

});


document.querySelectorAll(".navbar a").forEach(link => {

    link.addEventListener("click", closeMenu);

});


document.addEventListener("click", event => {

    if (!navbar.contains(event.target)) {

        closeMenu();

    }

});


document.addEventListener("keydown", event => {

    if (
        event.key === "Escape" &&
        navLinks.classList.contains("open")
    ) {

        closeMenu();

        menuToggle.focus();

    }

});


window.addEventListener("resize", () => {

    if (window.innerWidth > 960) {

        closeMenu();

    }

});


// ==========================================
// NAVBAR & SCROLL PROGRESS
// ==========================================

const progressBar = document.querySelector(
    ".scroll-progress"
);

const sections = document.querySelectorAll(
    "main > section[id]"
);

const navigationLinks = document.querySelectorAll(
    ".nav-links a"
);


function updateScroll() {

    const scrollPosition = window.scrollY;

    const documentHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const progress = documentHeight > 0
        ? Math.min(
            Math.max(scrollPosition / documentHeight, 0),
            1
        )
        : 0;


    // Scroll progress

    progressBar.style.transform = `scaleX(${progress})`;


    // Navbar appearance

    navbar.classList.toggle(
        "scrolled",
        scrollPosition > 20
    );


    // Find the currently visible section

    let currentSection = "home";

    sections.forEach(section => {

        const sectionTop =
            section.getBoundingClientRect().top;

        if (sectionTop <= 160) {

            currentSection = section.id;

        }

    });


    if (progress >= 0.995) {

        currentSection = "contact";

    }


    // Update active navigation link

    navigationLinks.forEach(link => {

        const isActive =
            link.getAttribute("href") ===
            `#${currentSection}`;

        link.classList.toggle("active", isActive);

        if (isActive) {

            link.setAttribute(
                "aria-current",
                "location"
            );

        } else {

            link.removeAttribute("aria-current");

        }

    });

}


let scrollScheduled = false;


function scheduleScrollUpdate() {

    if (scrollScheduled) return;

    scrollScheduled = true;

    window.requestAnimationFrame(() => {

        updateScroll();

        scrollScheduled = false;

    });

}


window.addEventListener(
    "scroll",
    scheduleScrollUpdate,
    { passive: true }
);

window.addEventListener("resize", scheduleScrollUpdate);

window.addEventListener("load", updateScroll);

updateScroll();


// ==========================================
// SCROLL REVEAL ANIMATIONS
// ==========================================

const revealElements = document.querySelectorAll(
    ".reveal"
);

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);


if (
    "IntersectionObserver" in window &&
    !reducedMotion.matches
) {

    const revealObserver = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.remove(
                        "pending"
                    );

                    entry.target.classList.add(
                        "visible"
                    );

                    revealObserver.unobserve(
                        entry.target
                    );

                }

            });

        },

        {
            threshold: 0.08,
            rootMargin: "0px 0px -35px 0px"
        }

    );


    revealElements.forEach(element => {

        element.classList.add("pending");

        revealObserver.observe(element);

    });

}


// ==========================================
// PROJECT MODAL
// ==========================================

const modal = document.getElementById("projectModal");

const closeModalButton =
    document.getElementById("closeModal");

const modalTitle =
    document.getElementById("modalTitle");

const modalDescription =
    document.getElementById("modalDescription");

const modalGallery =
    document.getElementById("modalGallery");

const modalVideo =
    document.getElementById("modalVideo");

const modalFeatures =
    document.getElementById("modalFeatures");


let previousFocus = null;


// ==========================================
// OPEN PROJECT
// ==========================================

function openProject(projectId) {

    const project = projects[projectId];

    if (!project) return;

    previousFocus = document.activeElement;


    // Clear previous project content

    modalGallery.replaceChildren();

    modalVideo.replaceChildren();

    modalFeatures.replaceChildren();


    // Project information

    modalTitle.textContent = project.title;

    modalDescription.textContent =
        project.description;


    // Project images

    project.images.forEach((imagePath, index) => {

        const image = document.createElement("img");

        image.src = imagePath;

        image.alt =
            `${project.title} preview ${index + 1}`;

        image.loading = index === 0
            ? "eager"
            : "lazy";

        image.addEventListener("error", () => {

            console.error(
                "Image could not be loaded:",
                imagePath
            );

            image.remove();

        });

        modalGallery.appendChild(image);

    });


    // YouTube demonstration

    if (project.video) {

        modalVideo.innerHTML = `
        <h3>Project Demonstration</h3>

        <div class="video-wrapper">

            <iframe
                src="https://www.youtube.com/embed/${project.video}?rel=0"
                title="CampusPark+ Demonstration"
                allow="accelerometer; autoplay; clipboard-write;
                       encrypted-media; gyroscope;
                       picture-in-picture; web-share"
                referrerpolicy="strict-origin-when-cross-origin"
                allowfullscreen>
            </iframe>

        </div>

        <a href="https://www.youtube.com/watch?v=${project.video}"
           target="_blank"
           rel="noopener noreferrer"
           class="text-link">

            Watch on YouTube ↗

        </a>
    `;

    }


    // Project contributions

    project.features.forEach(feature => {

        const item = document.createElement("li");

        item.textContent = feature;

        modalFeatures.appendChild(item);

    });


    // Display modal

    modal.showModal();

    modal.scrollTop = 0;

    document.body.classList.add("modal-open");

    closeModalButton.focus();

}


// ==========================================
// PROJECT BUTTONS
// ==========================================

document.querySelectorAll("[data-project]")
    .forEach(button => {

        button.addEventListener("click", () => {

            openProject(button.dataset.project);

        });

    });


// ==========================================
// CLOSE PROJECT
// ==========================================

closeModalButton.addEventListener("click", () => {

    modal.close();

});


// Close when clicking outside the modal

modal.addEventListener("click", event => {

    if (event.target !== modal) return;

    const bounds = modal.getBoundingClientRect();

    const clickedOutside =
        event.clientX < bounds.left ||
        event.clientX > bounds.right ||
        event.clientY < bounds.top ||
        event.clientY > bounds.bottom;

    if (clickedOutside) {

        modal.close();

    }

});


// Stop video and restore page scrolling

modal.addEventListener("close", () => {

    modalVideo.replaceChildren();

    document.body.classList.remove("modal-open");

    if (previousFocus) {

        previousFocus.focus({
            preventScroll: true
        });

    }

});