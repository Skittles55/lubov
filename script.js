
const tg = window.Telegram?.WebApp;

if (tg) {
    tg.ready();
    tg.expand();

    tg.setHeaderColor("#111010");
    tg.setBackgroundColor("#111010");
}

const startButton = document.getElementById("startButton");

startButton.addEventListener("click", () => {
    document.getElementById("letter").scrollIntoView({
        behavior: "smooth"
    });
});

// Плавное появление секций

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
}, {
    threshold: 0.12
});

document.querySelectorAll(".section, .final-section").forEach(section => {
    section.classList.add("reveal");
    observer.observe(section);
});
