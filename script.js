document.addEventListener("DOMContentLoaded", () => {
    /*TEXTOS RETRÁCTILES Y EXPANDIBLES AL HACER CLIC*/
    const parrafos = document.querySelectorAll(
        ".biografia-texto p, .interes p, .clase p, .actividad p"
    );

    const videoFondo = document.createElement("video");
videoFondo.src = "videos/fondoLoki.mp4"; // Cambia por el nombre de tu video dentro de videos/
videoFondo.className = "video-fondo-global";
videoFondo.autoplay = true;
videoFondo.muted = true;
videoFondo.loop = true;
videoFondo.playsInline = true;

document.body.prepend(videoFondo);

    parrafos.forEach((p) => {
        if (p.textContent.trim().length > 160) {
            p.classList.add("texto-colapsable", "contraido");

            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "btn-expandir";
            btn.textContent = "Leer más";

            p.insertAdjacentElement("afterend", btn);

            const alternarTexto = () => {
                const estaContraido = p.classList.toggle("contraido");
                btn.textContent = estaContraido ? "Leer más" : "Ver menos";
            };

            p.addEventListener("click", alternarTexto);
            btn.addEventListener("click", alternarTexto);
        }
    });

    /*VISOR DE IMAGEN A PANTALLA COMPLETA (LIGHTBOX)*/
    const overlay = document.createElement("div");
    overlay.className = "lightbox-overlay";
    overlay.innerHTML = `
        <button type="button" class="lightbox-close" id="lightbox-close" title="Cerrar">✕</button>
        <img class="lightbox-img" id="lightbox-img" alt="Vista ampliada">
    `;
    document.body.appendChild(overlay);

    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxClose = document.getElementById("lightbox-close");

    const abrirLightbox = (imgOrigen) => {
        lightboxImg.src = imgOrigen.currentSrc || imgOrigen.src;
        lightboxImg.alt = imgOrigen.alt || "Imagen ampliada";
        overlay.classList.add("activo");
    };

    const cerrarLightbox = () => {
        overlay.classList.remove("activo");
        lightboxImg.src = "";
    };

    document.querySelectorAll("main img").forEach((img) => {
        img.addEventListener("click", (e) => {
            e.stopPropagation();
            abrirLightbox(img);
        });
    });

    overlay.addEventListener("click", (e) => {
        if (e.target === overlay) {
            cerrarLightbox();
        }
    });

    lightboxClose.addEventListener("click", cerrarLightbox);

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && overlay.classList.contains("activo")) {
            cerrarLightbox();
        }
    });

    /*BOTÓN SIMPLE PLAY / PAUSA PARA UNA SOLA CANCIÓN*/
    const cancionEspecifica = new Audio("Musica/Loki.mp3.mpeg");
    cancionEspecifica.loop = true; // Cambia a false si no quieres que se repita
    cancionEspecifica.volume = 0.6;

    const btnMusica = document.createElement("button");
    btnMusica.type = "button";
    btnMusica.id = "btn-musica-unica";
    btnMusica.className = "btn-musica-flotante";
    btnMusica.textContent = "▶";

    document.body.appendChild(btnMusica);

    btnMusica.addEventListener("click", () => {
        if (cancionEspecifica.paused) {
            cancionEspecifica.play()
                .then(() => {
                    btnMusica.textContent = "⏸";
                })
                .catch(() => {
                    btnMusica.textContent = "⚠️ Revisa la ruta del audio";
                });
        } else {
            cancionEspecifica.pause();
            btnMusica.textContent = "▶";
        }
    });
});