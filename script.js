/**
 * Dedicated Static Script for Alsalmi Travels Privacy Policy
 * Hardcodes colors and support structures natively.
 */
document.addEventListener("DOMContentLoaded", function () {
    // 1. Hardcoded Alsalmi Configuration
    const config = {
        name: "السالمي للسفريات",
        fullName: "السالمي للسفريات والسياحة وخدمات الحج والعمرة",
        developer: "متابع لإدارة مكاتب السفريات",
        whatsapp: "967777773528",
        location: "الفرع الرئيسي، الجمهورية اليمنية",
        primaryColor: "#1B3665",
        secondaryColor: "#2596BE"
    };

    // 2. Inject Brand Identity into Root CSS variables
    document.documentElement.style.setProperty("--primary-color", config.primaryColor);
    document.documentElement.style.setProperty("--secondary-color", config.secondaryColor);

    // 3. Sidebar Active Scroll Highlighting Logic
    const sections = document.querySelectorAll(".scroll-target");
    const navLinks = document.querySelectorAll(".nav-list a");

    window.addEventListener("scroll", function () {
        let current = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 120)) {
                current = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${current}`) {
                link.classList.add("active");
            }
        });
    });
});
