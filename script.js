
// Welcome message
window.addEventListener("load", () => {
    console.log("Welcome to Meena's Spider Web Portfolio!");
});

// Spider animation on mouse movement
document.addEventListener("mousemove", (event) => {
    const spider = document.querySelector(".spider");

    if (spider) {
        const x = (event.clientX / window.innerWidth - 0.5) * 15;
        const y = (event.clientY / window.innerHeight - 0.5) * 15;

        spider.style.translate = `${x}px ${y}px`;
    }
});

// Navigation click effect
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", () => {
        console.log("Navigating to " + link.textContent);
    });
});
