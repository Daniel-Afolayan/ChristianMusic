const discoverButton = document.querySelector(".home-page .discover-button");

if (discoverButton) {
    const updateDance = () => {
        const isHovered = discoverButton.matches(":hover");
        const isKeyboardFocused = discoverButton.matches(":focus-visible");
        discoverButton.classList.toggle("is-dancing", isHovered || isKeyboardFocused);
    };

    discoverButton.addEventListener("mouseenter", updateDance);
    discoverButton.addEventListener("mouseleave", updateDance);
    discoverButton.addEventListener("focus", updateDance);
    discoverButton.addEventListener("blur", updateDance);
}

const exploreButton = document.querySelector(".home-page .explore-button");

if (exploreButton) {
    const updateFlash = () => {
        const isHovered = exploreButton.matches(":hover");
        const isKeyboardFocused = exploreButton.matches(":focus-visible");
        exploreButton.classList.toggle("is-flashing", isHovered || isKeyboardFocused);
    };

    exploreButton.addEventListener("mouseenter", updateFlash);
    exploreButton.addEventListener("mouseleave", updateFlash);
    exploreButton.addEventListener("focus", updateFlash);
    exploreButton.addEventListener("blur", updateFlash);
}

const youtubeButton = document.querySelector(".youtube-button");

if (youtubeButton) {
    const updateShake = () => {
        const isHovered = youtubeButton.matches(":hover");
        const isKeyboardFocused = youtubeButton.matches(":focus-visible");
        youtubeButton.classList.toggle("is-shaking", isHovered || isKeyboardFocused);
    };

    youtubeButton.addEventListener("mouseenter", updateShake);
    youtubeButton.addEventListener("mouseleave", updateShake);
    youtubeButton.addEventListener("focus", updateShake);
    youtubeButton.addEventListener("blur", updateShake);
}
