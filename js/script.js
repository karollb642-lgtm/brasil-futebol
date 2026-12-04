
document.addEventListener("DOMContentLoaded", function () {

    console.log("Brasil Futebol: JavaScript conectado correctamente.");


    // =========================================
    // 1. MENU DESPLEGABLE
    // =========================================

    const menuDesplegable = document.querySelector(".menu-desplegable");
    const enlaceDesplegable = document.querySelector(".enlace-desplegable");

    if (menuDesplegable && enlaceDesplegable) {

        // Abrir el menu al pasar el mouse
        menuDesplegable.addEventListener("mouseover", function () {

            menuDesplegable.classList.add("menu-abierto");

            enlaceDesplegable.setAttribute("aria-expanded", "true");

        });

        // Cerrar el menu al retirar el mouse
        menuDesplegable.addEventListener("mouseout", function (event) {

            if (!menuDesplegable.contains(event.relatedTarget)) {

                menuDesplegable.classList.remove("menu-abierto");

                enlaceDesplegable.setAttribute("aria-expanded", "false");

            }

        });

        // Abrir o cerrar al hacer clic
        enlaceDesplegable.addEventListener("click", function (event) {

            event.preventDefault();

            const estaAbierto = menuDesplegable.classList.contains("menu-abierto");

            menuDesplegable.classList.toggle("menu-abierto", !estaAbierto);

            enlaceDesplegable.setAttribute("aria-expanded", String(!estaAbierto));

        });

        // Cerrar al hacer clic fuera del menu
        document.addEventListener("click", function (event) {

            if (!menuDesplegable.contains(event.target)) {

                menuDesplegable.classList.remove("menu-abierto");

                enlaceDesplegable.setAttribute("aria-expanded", "false");

            }

        });

        // Cerrar con la tecla Escape
        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {

                menuDesplegable.classList.remove("menu-abierto");

                enlaceDesplegable.setAttribute("aria-expanded", "false");

                enlaceDesplegable.focus();

            }

        });

    }


    // =========================================
    // 2. CARRUSEL DE IMAGENES
    // =========================================

    const carrusel = document.querySelector("#carrusel");

    if (carrusel) {

        const diapositivas = carrusel.querySelectorAll(".diapositiva");

        const botonAnterior = carrusel.querySelector(".anterior");

        const botonSiguiente = carrusel.querySelector(".siguiente");

        const indicador = document.querySelector("#indicador-carrusel");

        let imagenActual = 0;

        let intervalo = null;

        const totalImagenes = diapositivas.length;


        // Mostrar la imagen seleccionada
        function mostrarImagen(indice) {

            diapositivas.forEach(function (diapositiva) {

                diapositiva.classList.remove("activa");

            });

            diapositivas[indice].classList.add("activa");

            if (indicador) {

                indicador.textContent =
                    "Imagen " + (indice + 1) + " de " + totalImagenes;

            }

        }


        // Avanzar a la siguiente imagen
        function siguienteImagen() {

            imagenActual++;

            if (imagenActual >= totalImagenes) {

                imagenActual = 0;

            }

            mostrarImagen(imagenActual);

        }


        // Regresar a la imagen anterior
        function anteriorImagen() {

            imagenActual--;

            if (imagenActual < 0) {

                imagenActual = totalImagenes - 1;

            }

            mostrarImagen(imagenActual);

        }


        // Iniciar cambio automatico con setInterval
        function iniciarCarrusel() {

            detenerCarrusel();

            intervalo = setInterval(function () {

                siguienteImagen();

            }, 4000);

        }


        // Detener cambio automatico
        function detenerCarrusel() {

            if (intervalo !== null) {

                clearInterval(intervalo);

                intervalo = null;

            }

        }


        // Boton para avanzar
        if (botonSiguiente) {

            botonSiguiente.addEventListener("click", function () {

                siguienteImagen();

                iniciarCarrusel();

            });

        }


        // Boton para regresar
        if (botonAnterior) {

            botonAnterior.addEventListener("click", function () {

                anteriorImagen();

                iniciarCarrusel();

            });

        }


        // Pausar cuando el mouse esta encima
        carrusel.addEventListener("mouseenter", detenerCarrusel);


        // Continuar cuando el mouse sale
        carrusel.addEventListener("mouseleave", iniciarCarrusel);


        // Pausar cuando se utiliza el teclado
        carrusel.addEventListener("focusin", detenerCarrusel);

        carrusel.addEventListener("focusout", function (event) {

            if (!carrusel.contains(event.relatedTarget)) {

                iniciarCarrusel();

            }

        });


        // Pausar cuando la pestaña no esta visible
        document.addEventListener("visibilitychange", function () {

            if (document.hidden) {

                detenerCarrusel();

            } else {

                iniciarCarrusel();

            }

        });


        // Mostrar la primera imagen e iniciar el carrusel
        mostrarImagen(imagenActual);

        iniciarCarrusel();

    }


    // =========================================
    // 3. MENSAJE PERSONALIZADO SEGUN LA HORA
    // =========================================

    const mensajeBienvenida = document.querySelector("#mensaje-bienvenida");

    if (mensajeBienvenida) {

        const horaActual = new Date().getHours();

        let mensaje = "";

        if (horaActual >= 5 && horaActual < 12) {

            mensaje = "¡Buenos días! Bienvenido a Brasil Futebol.";

        } else if (horaActual >= 12 && horaActual < 19) {

            mensaje = "¡Buenas tardes! Bienvenido a Brasil Futebol.";

        } else {

            mensaje = "¡Buenas noches! Bienvenido a Brasil Futebol.";

        }

        // Mostrar el mensaje en la pagina mediante el DOM
        mensajeBienvenida.textContent = mensaje;

    }

});
