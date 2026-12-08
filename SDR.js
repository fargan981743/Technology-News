// ==================== Stats Animation ====================

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver(
    (entries, observer) => {

        entries.forEach((entry) => {

            if (!entry.isIntersecting) return;

            const counter = entry.target;
            const target = Number(counter.dataset.target);
            const isMillion = counter.dataset.format === "million";

            const duration = 3000;
            const startTime = performance.now();

            function updateCounter(currentTime) {

                const progress = Math.min(
                    (currentTime - startTime) / duration,
                    1
                );

                const ease = 1 - Math.pow(1 - progress, 3);

                const current = Math.floor(ease * target);


                if (isMillion) {

                    if (progress < 1) {
                        counter.textContent =
                            current.toLocaleString() + "+";
                    } else {
                        counter.textContent = "2.5M+";
                    }

                } else {

                    counter.textContent =
                        current.toLocaleString() + "+";
                }


                if (progress < 1) {
                    requestAnimationFrame(updateCounter);
                }
            }

            requestAnimationFrame(updateCounter);


            observer.unobserve(counter);
        });
    },
    {
        threshold: 0.5
    }
);



counters.forEach((counter) => {
    counterObserver.observe(counter);
});





const menuBtn = document.getElementById("menu-btn");
const mobileMenu = document.getElementById("mobile-menu");

const line1 = menuBtn.querySelector(".line1");
const line2 = menuBtn.querySelector(".line2");
const line3 = menuBtn.querySelector(".line3");

// باز و بسته کردن منو
menuBtn.addEventListener("click", () => {

    mobileMenu.classList.toggle("hidden");

    // تبدیل همبرگر به X
    line1.classList.toggle("translate-y-2");
    line1.classList.toggle("rotate-45");

    line2.classList.toggle("opacity-0");

    line3.classList.toggle("-translate-y-2");
    line3.classList.toggle("-rotate-45");

});


// بستن منو با کلیک روی لینک‌ها
const menuLinks = mobileMenu.querySelectorAll("a");

menuLinks.forEach((link) => {

    link.addEventListener("click", () => {

        mobileMenu.classList.add("hidden");

        line1.classList.remove("translate-y-2", "rotate-45");

        line2.classList.remove("opacity-0");

        line3.classList.remove("-translate-y-2", "-rotate-45");

    });

});


// بستن منو با کلید Escape
document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        mobileMenu.classList.add("hidden");

        line1.classList.remove("translate-y-2", "rotate-45");

        line2.classList.remove("opacity-0");

        line3.classList.remove("-translate-y-2", "-rotate-45");

    }

});


// بستن منو هنگام رفتن به دسکتاپ
window.addEventListener("resize", () => {

    if (window.innerWidth >= 1024) {

        mobileMenu.classList.add("hidden");

        line1.classList.remove("translate-y-2", "rotate-45");

        line2.classList.remove("opacity-0");

        line3.classList.remove("-translate-y-2", "-rotate-45");

    }

});






// User 


const userBtn = document.getElementById("user-btn");
const userMenu = document.getElementById("user-menu");

userBtn.addEventListener("click", () => {

    userMenu.classList.toggle("hidden");

});
document.addEventListener("click", (event) => {

    if (
        !userBtn.contains(event.target) &&
        !userMenu.contains(event.target)
    ) {

        userMenu.classList.add("hidden");

    }

});
