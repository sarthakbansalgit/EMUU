(function () {
    "use strict";

    var yesButton = document.getElementById("yesButton");
    var noButton = document.getElementById("noButton");
    var actions = document.getElementById("proposalActions");
    var noResponse = document.getElementById("noResponse");
    var celebration = document.getElementById("yesCelebration");
    var celebrationTitle = document.getElementById("celebrationTitle");
    var confetti = document.getElementById("celebrationConfetti");
    var clockDays = document.getElementById("clockDays");
    var clockHours = document.getElementById("clockHours");
    var clockMinutes = document.getElementById("clockMinutes");
    var clockSeconds = document.getElementById("clockSeconds");
    var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var noHoverCount = 0;
    var clockInterval;
    var photoCards = document.querySelectorAll(".proposal-photo-card");

    photoCards.forEach(function (card) {
        card.style.setProperty("--photo-delay", (Math.random() * 1.5) + "s");
    });

    if (!yesButton || !noButton || !actions || !noResponse || !celebration || !celebrationTitle) {
        return;
    }

    function moveNoButton(event) {
        if (reducedMotion || event.pointerType !== "mouse" || noHoverCount >= 2) {
            return;
        }

        var offsets = [[-18, 7], [18, -7]];
        var offset = offsets[noHoverCount];
        noHoverCount += 1;
        noButton.style.transform = "translate(" + offset[0] + "px, " + offset[1] + "px)";
    }

    function showNoResponse() {
        actions.hidden = true;
        noResponse.hidden = false;
        var responseTitle = noResponse.querySelector("h2");
        responseTitle.setAttribute("tabindex", "-1");
        responseTitle.focus();
    }

    function updateClock() {
        if (!clockDays || !clockHours || !clockMinutes || !clockSeconds) {
            return;
        }

        var start = new Date(2026, 10, 18, 0, 0, 0, 0);
        var elapsedSeconds = Math.max(0, Math.floor((Date.now() - start.getTime()) / 1000));
        var days = Math.floor(elapsedSeconds / 86400);
        var hours = Math.floor((elapsedSeconds % 86400) / 3600);
        var minutes = Math.floor((elapsedSeconds % 3600) / 60);
        var seconds = elapsedSeconds % 60;

        clockDays.textContent = String(days);
        clockHours.textContent = String(hours).padStart(2, "0");
        clockMinutes.textContent = String(minutes).padStart(2, "0");
        clockSeconds.textContent = String(seconds).padStart(2, "0");
    }

    function createConfetti() {
        if (!confetti || reducedMotion) {
            return;
        }

        var colors = ["#f177a7", "#ffd1df", "#bd5a87", "#f7b76b", "#fff2f7"];
        for (var index = 0; index < 36; index += 1) {
            var piece = document.createElement("span");
            var shape = index % 3;
            piece.className = "confetti-piece";
            if (shape === 0) {
                piece.classList.add("confetti-heart");
                piece.textContent = "♡";
            } else if (shape === 1) {
                piece.classList.add("confetti-bubble");
            } else {
                piece.classList.add("confetti-spark");
                piece.textContent = "✦";
            }
            piece.style.setProperty("--confetti-color", colors[index % colors.length]);
            piece.style.setProperty("--confetti-x", (Math.random() * 100 - 50) + "vw");
            piece.style.setProperty("--confetti-rotate", (Math.random() * 720 - 360) + "deg");
            piece.style.setProperty("--confetti-delay", (Math.random() * 0.45) + "s");
            piece.style.width = (6 + Math.random() * 9) + "px";
            piece.style.height = (8 + Math.random() * 12) + "px";
            confetti.appendChild(piece);
            window.setTimeout(function (node) {
                node.remove();
            }, 2400, piece);
        }
    }

    function showCelebration() {
        var card = document.getElementById("proposalCard");
        if (card) {
            card.hidden = true;
        }
        celebration.hidden = false;
        updateClock();
        clockInterval = window.setInterval(updateClock, 1000);
        createConfetti();
        celebrationTitle.setAttribute("tabindex", "-1");
        celebrationTitle.focus({ preventScroll: true });
        celebration.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
    }

    noButton.addEventListener("pointerenter", moveNoButton);
    noButton.addEventListener("click", showNoResponse);
    yesButton.addEventListener("click", showCelebration);

    window.addEventListener("pagehide", function () {
        if (clockInterval) {
            window.clearInterval(clockInterval);
        }
    });
}());
