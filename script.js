function openMenu() {
    const menu = document.getElementById("menu");
    if (!menu) return;

    menu.classList.add("active");
    menu.setAttribute("aria-hidden", "false");
    document.body.classList.add("menu-open");

    const menuButton = document.querySelector(".menu-button");
    menuButton?.setAttribute("aria-expanded", "true");
    menu.querySelector(".close")?.focus();
}

function closeMenu() {
    const menu = document.getElementById("menu");
    if (!menu) return;

    menu.classList.remove("active");
    menu.setAttribute("aria-hidden", "true");
    document.body.classList.remove("menu-open");

    const menuButton = document.querySelector(".menu-button");
    menuButton?.setAttribute("aria-expanded", "false");
}

document.addEventListener("DOMContentLoaded", () => {
    const menu = document.getElementById("menu");
    const menuLinks = menu ? menu.querySelectorAll("a") : [];

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && menu?.classList.contains("active")) {
            closeMenu();
            document.querySelector(".menu-button")?.focus();
        }
    });

    menuLinks.forEach((link) => {
        link.addEventListener("click", closeMenu);
    });

    const categoryButtons = document.querySelectorAll(".categories [data-category]");
    const newsItems = document.querySelectorAll(".news-list[data-category]");

    categoryButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const selectedCategory = button.dataset.category;

            categoryButtons.forEach((categoryButton) => {
                categoryButton.setAttribute(
                    "aria-pressed",
                    String(categoryButton === button)
                );
            });

            newsItems.forEach((item) => {
                item.hidden = selectedCategory !== "ALL" && item.dataset.category !== selectedCategory;
            });
        });
    });

    const memberCards = document.querySelectorAll(".member-card");
    const memberButtons = document.querySelectorAll(".member-selector [data-member-index]");
    const memberSlider = document.querySelector(".member-slider");
    const memberTrack = document.querySelector(".member-track");
    const memberSelector = document.querySelector(".member-selector");
    let flowerRotation = 0;

    memberButtons.forEach((button, selectedIndex) => {
        button.addEventListener("click", () => {
            if (memberSelector) {
                const desiredRotation = -selectedIndex * 72;
                const shortestRotation = ((desiredRotation - flowerRotation + 540) % 360) - 180;
                flowerRotation += shortestRotation;
                memberSelector.style.setProperty("--flower-rotation", `${flowerRotation}deg`);
            }

            memberSlider?.classList.add("has-active-member");
            memberTrack?.classList.add("has-active-member");

            memberCards.forEach((card, index) => {
                const isSelected = index === selectedIndex;
                card.classList.toggle("is-active", isSelected);
                card.setAttribute("aria-hidden", String(!isSelected));
            });

            memberButtons.forEach((memberButton, index) => {
                memberButton.setAttribute("aria-pressed", String(index === selectedIndex));
            });

            const selectedCard = memberCards[selectedIndex];
            selectedCard?.focus({ preventScroll: true });
        });
    });

    const revealItems = document.querySelectorAll(
        ".section-title, .news-item, .news-list, .music-card, .goods-card, .schedule-item, .next-live, .concept-section, .page-hero"
    );

    const revealOrder = new Map();

    revealItems.forEach((item) => {
        const parent = item.parentElement;
        const order = revealOrder.get(parent) || 0;

        item.style.setProperty("--reveal-delay", `${Math.min(order, 4) * 90}ms`);
        revealOrder.set(parent, order + 1);
        item.classList.add("reveal");
    });

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.15 }
    );

    revealItems.forEach((item) => observer.observe(item));

    const sections = document.querySelectorAll("main > section");

    sections.forEach((section) => {
        section.classList.add("scroll-section");
    });

    const sectionObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                entry.target.classList.toggle("is-in-view", entry.isIntersecting);
            });
        },
        { threshold: 0.35, rootMargin: "-64px 0px -10% 0px" }
    );

    sections.forEach((section) => sectionObserver.observe(section));

    // スクロール位置を細いラインで表示
    const scrollProgress = document.createElement("div");
    scrollProgress.className = "scroll-progress";
    scrollProgress.setAttribute("aria-hidden", "true");
    document.body.prepend(scrollProgress);

    const heroImage = document.querySelector(".hero > picture img");
    let scrollFrame = null;

    function updateScrollEffects() {
        const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;

        scrollProgress.style.transform = `scaleX(${progress})`;

        if (heroImage && !reducedMotion.matches) {
            const heroOffset = Math.min(window.scrollY * 0.12, 55);
            heroImage.style.setProperty("--hero-parallax", `${heroOffset}px`);
        }

        scrollFrame = null;
    }

    window.addEventListener("scroll", () => {
        if (scrollFrame === null) {
            scrollFrame = window.requestAnimationFrame(updateScrollEffects);
        }
    }, { passive: true });

    updateScrollEffects();

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!reducedMotion.matches) {
        document.querySelectorAll(".top-members, .concept-copy, .news-section").forEach((section) => {
            const petalLayer = document.createElement("span");
            petalLayer.className = "ambient-petals";
            petalLayer.setAttribute("aria-hidden", "true");

            const isMobile = window.matchMedia("(max-width: 600px)").matches;
            const petalCount = isMobile ? 3 : 5;

            for (let index = 0; index < petalCount; index += 1) {
                const petal = document.createElement("span");
                petal.className = "ambient-petal";
                petal.style.setProperty("--petal-left", `${8 + Math.random() * 84}%`);
                petal.style.setProperty("--petal-top", `${8 + Math.random() * 84}%`);
                petal.style.setProperty("--petal-size", `${isMobile ? 6 + Math.random() * 8 : 8 + Math.random() * 12}px`);
                petal.style.setProperty("--petal-delay", `${-Math.random() * 8}s`);
                petal.style.setProperty("--petal-duration", `${6 + Math.random() * 5}s`);
                petalLayer.appendChild(petal);
            }

            section.appendChild(petalLayer);
        });
    }

    let lastScrollPosition = window.scrollY;
    let scrollParticleCooldown = 0;
    const topMusicSection = document.querySelector(".top-music");

    function createScrollPetal() {
        if (reducedMotion.matches) return;
        const isMobile = window.matchMedia("(max-width: 600px)").matches;
        const maxPetals = isMobile ? 4 : 10;
        if (document.querySelectorAll(".scroll-petal").length >= maxPetals) return;

        const petal = document.createElement("span");
        petal.className = "scroll-petal";
        petal.setAttribute("aria-hidden", "true");

        const size = isMobile ? 5 + Math.random() * 7 : 7 + Math.random() * 9;
        const startX = 5 + Math.random() * 90;
        const drift = isMobile ? -45 + Math.random() * 90 : -80 + Math.random() * 160;
        const duration = 2.8 + Math.random() * 2.2;
        const rotation = 180 + Math.random() * 540;
        const colorIndex = Math.floor(Math.random() * 4);

        petal.style.setProperty("--petal-size", `${size}px`);
        petal.style.setProperty("--petal-start-x", `${startX}vw`);
        petal.style.setProperty("--petal-drift", `${drift}px`);
        petal.style.setProperty("--petal-duration", `${duration}s`);
        petal.style.setProperty("--petal-rotation", `${rotation}deg`);
        petal.style.setProperty("--petal-color", ["#d8c9e8", "#eee1ef", "#c9bedf", "#f3d6df"][colorIndex]);

        document.body.appendChild(petal);
        petal.addEventListener("animationend", () => petal.remove(), { once: true });
    }

    window.addEventListener("scroll", () => {
        const now = performance.now();
        const scrollPosition = window.scrollY;
        const movedDown = scrollPosition > lastScrollPosition;
        const scrollDistance = Math.abs(scrollPosition - lastScrollPosition);
        const hasPassedMusic = !topMusicSection
            || scrollPosition >= topMusicSection.offsetTop + topMusicSection.offsetHeight;

        if (hasPassedMusic && movedDown && scrollDistance >= 36 && now - scrollParticleCooldown >= 140) {
            createScrollPetal();
            scrollParticleCooldown = now;
            lastScrollPosition = scrollPosition;
        } else if (scrollDistance >= 36) {
            lastScrollPosition = scrollPosition;
        }
    }, { passive: true });
});