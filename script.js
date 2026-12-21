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

    const goodsDialog = document.getElementById("goods-dialog");

    if (goodsDialog instanceof HTMLDialogElement) {
        const dialogImage = goodsDialog.querySelector(".goods-dialog-image");
        const dialogTitle = goodsDialog.querySelector("#goods-dialog-title");
        const dialogPrice = goodsDialog.querySelector(".goods-dialog-price");
        const dialogDescription = goodsDialog.querySelector(".goods-dialog-description");
        const closeButton = goodsDialog.querySelector(".goods-dialog-close");

        document.querySelectorAll(".goods-open").forEach((button) => {
            button.addEventListener("click", () => {
                const sourceImage = button.querySelector("img");
                const { goodsName, goodsPrice, goodsDescription } = button.dataset;

                if (
                    !(dialogImage instanceof HTMLImageElement) ||
                    !dialogTitle ||
                    !dialogPrice ||
                    !dialogDescription ||
                    !sourceImage ||
                    !goodsName ||
                    !goodsPrice ||
                    !goodsDescription
                ) {
                    console.error("商品詳細を表示するための情報が不足しています。");
                    return;
                }

                dialogImage.src = sourceImage.currentSrc || sourceImage.src;
                dialogTitle.textContent = goodsName;
                dialogPrice.textContent = goodsPrice;
                dialogDescription.textContent = goodsDescription;
                goodsDialog.showModal();
                closeButton?.focus();
            });
        });

        closeButton?.addEventListener("click", () => goodsDialog.close());
        goodsDialog.addEventListener("keydown", (event) => {
            if (event.key === "Escape") {
                event.preventDefault();
                goodsDialog.close();
            }
        });
        goodsDialog.addEventListener("click", (event) => {
            if (event.target === goodsDialog) {
                goodsDialog.close();
            }
        });
    }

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

    const isMobileViewport = window.matchMedia("(max-width: 767px)").matches;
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
        {
            threshold: isMobileViewport ? 0.08 : 0.15,
            rootMargin: isMobileViewport ? "0px 0px -5% 0px" : "0px"
        }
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
        {
            threshold: isMobileViewport ? 0.12 : 0.35,
            rootMargin: isMobileViewport ? "-32px 0px -5% 0px" : "-64px 0px -10% 0px"
        }
    );

    sections.forEach((section) => sectionObserver.observe(section));

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const conceptSection = document.querySelector(".concept-copy");

    if (!reducedMotion.matches && conceptSection) {
        const petalLayer = document.createElement("span");
        petalLayer.className = "ambient-petals";
        petalLayer.setAttribute("aria-hidden", "true");

        const isMobile = window.matchMedia("(max-width: 600px)").matches;
        const petalCount = isMobile ? 3 : 5;

        for (let index = 0; index < petalCount; index += 1) {
            const petal = document.createElement("span");
            petal.className = "ambient-petal";
            petal.style.setProperty("--petal-left", `${8 + Math.random() * 84}%`);
            petal.style.setProperty("--petal-top", `${4 + Math.random() * 18}%`);
            petal.style.setProperty("--petal-size", `${isMobile ? 6 + Math.random() * 8 : 8 + Math.random() * 12}px`);
            petal.style.setProperty("--petal-delay", `${-Math.random() * 8}s`);
            petal.style.setProperty("--petal-duration", `${6 + Math.random() * 5}s`);
            petal.style.setProperty("--petal-drift", `${-40 + Math.random() * 80}px`);
            petalLayer.appendChild(petal);
        }

        conceptSection.appendChild(petalLayer);
    }
});