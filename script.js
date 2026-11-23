function openMenu() {
    const menu = document.getElementById("menu");
    if (menu) menu.classList.add("active");
}

function closeMenu() {
    const menu = document.getElementById("menu");
    if (menu) menu.classList.remove("active");
}

document.addEventListener("DOMContentLoaded", () => {
    const menu = document.getElementById("menu");
    const menuLinks = menu ? menu.querySelectorAll("a") : [];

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

    memberButtons.forEach((button, selectedIndex) => {
        button.addEventListener("click", () => {
            memberCards.forEach((card, index) => {
                const isSelected = index === selectedIndex;
                card.classList.toggle("is-active", isSelected);
                card.setAttribute("aria-hidden", String(!isSelected));
            });

            memberButtons.forEach((memberButton, index) => {
                memberButton.setAttribute("aria-pressed", String(index === selectedIndex));
            });
        });
    });

    const revealItems = document.querySelectorAll(
        ".section-title, .news-item, .news-list, .music-card, .goods-card, .schedule-item, .next-live, .concept-section, .page-hero"
    );

    revealItems.forEach((item) => {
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
});