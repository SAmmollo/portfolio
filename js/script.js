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
const themeButton=document.querySelector('.theme-toggle');
const lightSheet=document.createElement('link');lightSheet.rel='stylesheet';lightSheet.href='css/light.css?v=22';lightSheet.media='not all';document.head.append(lightSheet);
function applyTheme(theme){const light=theme==='light';document.documentElement.dataset.theme=light?'light':'dark';lightSheet.media=light?'all':'not all';if(themeButton){themeButton.textContent=light?'☾ Mode sombre':'☀ Mode clair';themeButton.setAttribute('aria-pressed',String(light));themeButton.setAttribute('aria-label',light?'Activer le thème sombre':'Activer le thème clair');}try{localStorage.setItem('portfolio-theme',light?'light':'dark')}catch(e){}}
applyTheme(document.documentElement.dataset.theme);themeButton?.addEventListener('click',()=>applyTheme(document.documentElement.dataset.theme==='light'?'dark':'light'));

const langButton=document.querySelector('.language-toggle');let lang='fr';try{lang=localStorage.getItem('portfolio-language')||'fr'}catch(e){}function applyLanguage(l){lang=l==='en'?'en':'fr';document.documentElement.lang=lang;document.querySelectorAll('[data-fr][data-en]').forEach(el=>el.textContent=el.dataset[lang]);if(langButton)langButton.textContent=lang==='fr'?'EN':'FR';if(themeButton){const light=document.documentElement.dataset.theme==='light';themeButton.textContent=lang==='en'?(light?'☾ Dark mode':'☀ Light mode'):(light?'☾ Mode sombre':'☀ Mode clair');}try{localStorage.setItem('portfolio-language',lang)}catch(e){}}applyLanguage(lang);langButton?.addEventListener('click',()=>applyLanguage(lang==='fr'?'en':'fr'));themeButton?.addEventListener('click',()=>applyLanguage(lang));
const search21=document.querySelector('#project-search'), cards21=[...document.querySelectorAll('.explore-card')], filters21=[...document.querySelectorAll('[data-filter]')];let filter21='all';function refresh21(){let n=0;cards21.forEach(c=>{const q=(search21?.value||'').toLowerCase().trim();c.hidden=!(filter21==='all'||c.dataset.category.split(' ').includes(filter21))||!c.textContent.toLowerCase().includes(q);if(!c.hidden)n++});const count=document.querySelector('#project-count');if(count)count.textContent=lang==='fr'?`${n} projet(s) affiché(s)`:`${n} project(s) displayed`;if(search21)search21.placeholder=lang==='fr'?'Rechercher un projet…':'Search projects…';if(langButton)langButton.textContent=lang==='fr'?'🇫🇷 FR':'🇬🇧 EN';if(themeButton){themeButton.textContent='☀  ☾';themeButton.title=lang==='fr'?'Changer le thème':'Switch theme'}document.querySelectorAll('[data-placeholder-fr]').forEach(e=>e.placeholder=e.dataset[lang==='fr'?'placeholderFr':'placeholderEn']);}filters21.forEach(b=>b.addEventListener('click',()=>{filter21=b.dataset.filter;filters21.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));refresh21()}));search21?.addEventListener('input',refresh21);langButton?.addEventListener('click',refresh21);themeButton?.addEventListener('click',refresh21);refresh21();
