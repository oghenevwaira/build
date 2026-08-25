/* =========================
   MOBILE MENU
========================= */

const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

menuBtn.addEventListener("click", () => {

    mobileMenu.classList.toggle("active");

});


/* Close mobile menu when clicking a link */

document.querySelectorAll(".mobile-menu a").forEach(link => {

    link.addEventListener("click", () => {

        mobileMenu.classList.remove("active");

    });

});


/* =========================
   SMOOTH SCROLL
========================= */

function scrollToSection(id) {

    const section = document.getElementById(id);

    if (section) {

        section.scrollIntoView({
            behavior: "smooth"
        });

    }

}


/* =========================
   CONNECT WALLET
========================= */

const connectBtn = document.getElementById("connectBtn");

connectBtn.addEventListener("click", () => {

    openModal();

});


/* =========================
   MODAL
========================= */

const modal = document.getElementById("modal");

function openModal() {

    modal.classList.add("active");

}

function closeModal() {

    modal.classList.remove("active");

}


/* Close modal when clicking outside */

modal.addEventListener("click", (event) => {

    if (event.target === modal) {

        closeModal();

    }

});


/* =========================
   WALLET BUTTONS
========================= */

document.querySelectorAll(".wallet-option").forEach(button => {

    button.addEventListener("click", () => {

        button.innerHTML = "✓ Wallet selected";

        button.style.borderColor = "#6089f0";

        setTimeout(() => {

            closeModal();

        }, 1000);

    });

});


/* =========================
   NOTIFICATIONS
========================= */

const clearNotifications =
    document.getElementById("clearNotifications");

const notificationList =
    document.getElementById("notificationList");

clearNotifications.addEventListener("click", () => {

    notificationList.innerHTML = `
        <div style="
            padding:20px 0;
            text-align:center;
            color:#687086;
            font-size:11px;
        ">
            No notifications
        </div>
    `;

});


/* =========================
   ANIMATED STATISTICS
========================= */

const counters =
    document.querySelectorAll("[data-target]");

let countersStarted = false;

function animateCounters() {

    if (countersStarted) return;

    countersStarted = true;

    counters.forEach(counter => {

        const target =
            Number(counter.getAttribute("data-target"));

        let current = 0;

        const increment =
            target / 60;

        function update() {

            current += increment;

            if (current < target) {

                counter.textContent =
                    Math.floor(current) + "+";

                requestAnimationFrame(update);

            } else {

                counter.textContent =
                    target + "+";

            }

        }

        update();

    });

}


/* Start counter when hero is visible */

const heroObserver =
    new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    animateCounters();

                }

            });

        },
        {
            threshold: 0.3
        }
    );

heroObserver.observe(
    document.querySelector(".hero")
);


/* =========================
   FEATURE SCROLL ANIMATION
========================= */

const featureObserver =
    new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                }

            });

        },
        {
            threshold: 0.15
        }
    );


document.querySelectorAll(".feature").forEach(feature => {

    featureObserver.observe(feature);

});


/* =========================
   BUTTON FEEDBACK
========================= */

document.querySelectorAll(".small-btn").forEach(button => {

    button.addEventListener("click", () => {

        const originalText = button.textContent;

        button.textContent = "Loading...";

        setTimeout(() => {

            button.textContent = "✓ Ready";

        }, 700);

        setTimeout(() => {

            button.textContent = originalText;

        }, 1800);

    });

});


/* =========================
   ESCAPE KEY
========================= */

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        closeModal();

        mobileMenu.classList.remove("active");

    }

});


/* =========================
   NAVBAR SCROLL EFFECT
========================= */

window.addEventListener("scroll", () => {

    const navbar =
        document.querySelector(".navbar");

    if (window.scrollY > 50) {

        navbar.style.background =
            "rgba(5,7,13,0.96)";

    } else {

        navbar.style.background =
            "rgba(5,7,13,0.8)";

    }

});