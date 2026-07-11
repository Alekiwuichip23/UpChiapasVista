document.addEventListener("DOMContentLoaded", () => {
    configurarFormulario();
    configurarCarrusel();
});

function configurarFormulario() {
    const contactForm = document.getElementById("form-contacto");
    const responseMessage = document.getElementById("form-response");

    if (!contactForm || !responseMessage) {
        return;
    }

    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const nombreInput = document.getElementById("nombre");
        const correoInput = document.getElementById("correo");
        const telefonoInput = document.getElementById("telefono");
        const mensajeInput = document.getElementById("mensaje");

        if (
            !nombreInput ||
            !correoInput ||
            !telefonoInput ||
            !mensajeInput
        ) {
            console.error("No se encontraron todos los campos.");
            return;
        }

        const formData = {
            nombre: nombreInput.value.trim(),
            correo: correoInput.value.trim(),
            telefono: telefonoInput.value.trim(),
            mensaje: mensajeInput.value.trim()
        };

        responseMessage.textContent =
            `¡Gracias por tu interés, ${formData.nombre}! ` +
            `Hemos recibido tu solicitud. Pronto nos comunicaremos contigo ` +
            `al correo ${formData.correo}.`;

        responseMessage.classList.remove("hidden-message");
        responseMessage.classList.add("success");

        contactForm.reset();
    });
}

let indiceSlide = 1;
let intervaloCarrusel;

function configurarCarrusel() {
    const slides = document.getElementsByClassName("slides");

    if (slides.length === 0) {
        return;
    }

    mostrarSlide(indiceSlide);

    intervaloCarrusel = setInterval(() => {
        cambiarSlide(1, false);
    }, 4000);
}

function cambiarSlide(cambio, reiniciar = true) {
    indiceSlide += cambio;
    mostrarSlide(indiceSlide);

    if (reiniciar) {
        reiniciarCarrusel();
    }
}

function mostrarSlide(indice) {
    const slides = document.getElementsByClassName("slides");

    if (slides.length === 0) {
        return;
    }

    if (indice > slides.length) {
        indiceSlide = 1;
    }

    if (indice < 1) {
        indiceSlide = slides.length;
    }

    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    slides[indiceSlide - 1].style.display = "block";
}

function reiniciarCarrusel() {
    clearInterval(intervaloCarrusel);

    intervaloCarrusel = setInterval(() => {
        cambiarSlide(1, false);
    }, 4000);
}