(function () {
    "use strict";

    var letterButton = document.getElementById("letterOpenButton");
    var letterMessage = document.getElementById("birthdayMessage");
    var candleButton = document.getElementById("candleButton");
    var wishResult = document.getElementById("wishResult");
    var sendLoveButton = document.getElementById("sendLoveButton");
    var heartField = document.getElementById("floatingHearts");
    var progress = document.getElementById("scrollProgress");
    var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (letterButton && letterMessage) {
        letterButton.addEventListener("click", function () {
            var isOpen = letterButton.getAttribute("aria-expanded") === "true";
            letterButton.setAttribute("aria-expanded", String(!isOpen));
            letterMessage.hidden = isOpen;
            letterButton.querySelector("span").textContent = isOpen ? "Open your letter" : "Close your letter";
        });
    }

    function sendHeartBurst() {
        if (!heartField) {
            return;
        }

        var symbols = ["♡", "♥", "✦"];
        var origin = sendLoveButton ? sendLoveButton.getBoundingClientRect() : null;
        for (var index = 0; index < 9; index += 1) {
            var heart = document.createElement("span");
            heart.className = "floating-heart heart-burst";
            heart.textContent = symbols[index % symbols.length];
            heart.style.left = (origin ? origin.left + origin.width / 2 : window.innerWidth / 2) + "px";
            heart.style.top = (origin ? origin.top : window.innerHeight * 0.7) + "px";
            heart.style.setProperty("--burst-x", (Math.random() * 180 - 90) + "px");
            heart.style.setProperty("--burst-y", (Math.random() * -150 - 50) + "px");
            heartField.appendChild(heart);
            window.setTimeout(function (node) {
                node.remove();
            }, 1250, heart);
        }
    }

    if (candleButton && wishResult) {
        candleButton.addEventListener("click", function () {
            if (candleButton.getAttribute("aria-pressed") === "true") {
                return;
            }
            candleButton.setAttribute("aria-pressed", "true");
            wishResult.textContent = "Wish sent into the universe. May it find its way to you. ♡";
            sendHeartBurst();
        });
    }

    if (sendLoveButton) {
        sendLoveButton.addEventListener("click", function () {
            sendHeartBurst();
            sendLoveButton.innerHTML = "<span aria-hidden=\"true\">♥</span> A little love, just for you <span aria-hidden=\"true\">♥</span>";
        });
    }

    if (heartField && !reducedMotion) {
        for (var count = 0; count < 17; count += 1) {
            var floatingHeart = document.createElement("span");
            floatingHeart.className = "floating-heart";
            floatingHeart.textContent = count % 3 === 0 ? "♡" : "♥";
            floatingHeart.style.left = (Math.random() * 100) + "%";
            floatingHeart.style.setProperty("--duration", (11 + Math.random() * 10) + "s");
            floatingHeart.style.setProperty("--delay", (-Math.random() * 18) + "s");
            heartField.appendChild(floatingHeart);
        }
    }

    var revealItems = document.querySelectorAll(".reveal-on-scroll");
    if ("IntersectionObserver" in window && !reducedMotion) {
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.14 });
        revealItems.forEach(function (item) {
            observer.observe(item);
        });
    } else {
        revealItems.forEach(function (item) {
            item.classList.add("is-visible");
        });
    }

    function updateProgress() {
        if (!progress) {
            return;
        }
        var scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
        var percent = scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;
        progress.style.width = Math.min(100, Math.max(0, percent)) + "%";
    }
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    updateProgress();
}());
