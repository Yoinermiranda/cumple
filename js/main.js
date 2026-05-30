// Corazones flotando constantemente
function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "vw";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 6000);
}

setInterval(createHeart, 500);


// Esperar a que cargue todo el HTML
document.addEventListener("DOMContentLoaded", () => {

    const surpriseBtn = document.getElementById("surprise");
    const secretMessage = document.getElementById("secretMessage");

    // Verifica que existan los elementos
    if (surpriseBtn && secretMessage) {

        surpriseBtn.addEventListener("click", () => {

            secretMessage.style.display = "block";

            // Lluvia de corazones
            for (let i = 0; i < 100; i++) {

                const heart = document.createElement("div");

                heart.classList.add("heart-fall");

                heart.innerHTML = "❤️";

                heart.style.left = Math.random() * 100 + "vw";

                heart.style.fontSize =
                    (Math.random() * 20 + 20) + "px";

                heart.style.animationDuration =
                    (Math.random() * 4 + 3) + "s";

                document.body.appendChild(heart);

                setTimeout(() => {
                    heart.remove();
                }, 7000);
            }

        });

    }

});