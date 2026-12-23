const navToggle = document.querySelector(".navbar__toggle");
const navMenu = document.querySelector(".navbar__menu");

if (navToggle && navMenu) {
    const closeMenu = () => {
        navToggle.setAttribute("aria-expanded", "false");
        navMenu.classList.remove("is-open");
        document.body.classList.remove("nav-open");
    };

    navToggle.addEventListener("click", () => {
        const isOpen = navToggle.getAttribute("aria-expanded") === "true";

        navToggle.setAttribute("aria-expanded", String(!isOpen));
        navMenu.classList.toggle("is-open", !isOpen);
        document.body.classList.toggle("nav-open", !isOpen);
    });

    navMenu.addEventListener("click", (event) => {
        if (event.target instanceof HTMLAnchorElement) {
            closeMenu();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeMenu();
        }
    });
}

const sectionLinks = document.querySelectorAll("[data-section-link]");
const trackedSections = Array.from(sectionLinks)
    .map((link) => document.getElementById(link.dataset.sectionLink))
    .filter(Boolean);

const setActiveSection = (sectionId) => {
    sectionLinks.forEach((link) => {
        const isActive = link.dataset.sectionLink === sectionId;

        link.classList.toggle("is-active", isActive);

        if (isActive) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });
};

if (sectionLinks.length && trackedSections.length && "IntersectionObserver" in window) {
    const hashSection = window.location.hash.replace("#", "");

    if (hashSection && document.getElementById(hashSection)) {
        setActiveSection(hashSection);
    }

    const sectionObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setActiveSection(entry.target.id);
                }
            });
        },
        {
            rootMargin: "-42% 0px -46% 0px",
            threshold: 0
        }
    );

    trackedSections.forEach((section) => sectionObserver.observe(section));
}

const revealElements = document.querySelectorAll(".reveal");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const portrait = document.querySelector("[data-portrait]");

if (portrait) {
    portrait.addEventListener("error", () => {
        portrait.hidden = true;
        portrait.parentElement?.classList.add("is-missing");
    });
}

if (prefersReducedMotion) {
    revealElements.forEach((element) => element.classList.add("is-visible"));
} else if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.14 }
    );

    revealElements.forEach((element) => revealObserver.observe(element));
} else {
    revealElements.forEach((element) => element.classList.add("is-visible"));
}


const form = document.querySelector('[data-local-contact-form]');
if(form) form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);if(d.get('website'))return;const body=`Nom : ${d.get('name')}\nEmail : ${d.get('email')}\n\n${d.get('message')}`;location.href='mailto:belaouchesa@gmail.com?subject='+encodeURIComponent(d.get('subject'))+'&body='+encodeURIComponent(body);});