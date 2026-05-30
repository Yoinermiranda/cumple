document.addEventListener("DOMContentLoaded", () => {

    const btn = document.getElementById("openLetter");
    const carta = document.getElementById("loveLetter");

    if (!btn || !carta) return;

    carta.style.display = "none";

    btn.addEventListener("click", () => {

        if (carta.style.display === "none") {

            carta.style.display = "block";
            btn.textContent = "💌 Cerrar Carta";

        } else {

            carta.style.display = "none";
            btn.textContent = "💌 Abrir Carta";

        }

    });

});