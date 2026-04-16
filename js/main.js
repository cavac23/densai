document.addEventListener("DOMContentLoaded", () => {
    console.log("main.js cargado");

    /* FILTRO DE ORDEN */
    const select = document.getElementById("ordenar");
    const grid = document.querySelector(".product-grid");

    if (select && grid) {
        select.addEventListener("change", () => {
            const productos = Array.from(document.querySelectorAll(".product-card"));
            let ordenados;

            if (select.value === "precio-mayor") {
                ordenados = productos.sort((a, b) =>
                    b.dataset.precio - a.dataset.precio
                );
            } else if (select.value === "precio-menor") {
                ordenados = productos.sort((a, b) =>
                    a.dataset.precio - b.dataset.precio
                );
            } else if (select.value === "alfabetico") {
                ordenados = productos.sort((a, b) =>
                    a.dataset.nombre.localeCompare(b.dataset.nombre)
                );
            } else {
                ordenados = productos;
            }

            grid.innerHTML = "";
            ordenados.forEach(producto => grid.appendChild(producto));
        });
    }

    /* CARRUSEL */
    const track = document.getElementById("carousel-track");
    const carousel = document.getElementById("carousel");

    if (track && carousel) {
        let posicion = 0;
        let velocidad = 0.7;

        function animarCarrusel() {
            const mitadTrack = track.scrollWidth / 2;

            posicion += velocidad;

            if (posicion >= mitadTrack) {
                posicion -= mitadTrack;
            }

            track.style.transform = `translateX(-${posicion}px)`;
            requestAnimationFrame(animarCarrusel);
        }

        requestAnimationFrame(animarCarrusel);
    }

    /* CONTADOR CARRITO */
    let contador = sessionStorage.getItem("carrito");

    if (contador === null) {
        contador = 0;
    } else {
        contador = parseInt(contador);
    }

    const contadorElemento = document.getElementById("contador");

    if (contadorElemento) {
        contadorElemento.textContent = contador;
    }

    document.querySelectorAll(".comprar").forEach(btn => {
        btn.addEventListener("click", () => {
            contador++;
            sessionStorage.setItem("carrito", contador);

            if (contadorElemento) {
                contadorElemento.textContent = contador;
            }

            btn.innerText = "✔ Añadido";
            btn.style.backgroundColor = "green";

            setTimeout(() => {
                btn.innerText = "Comprar";
                btn.style.backgroundColor = "#000";
            }, 1000);
        });
    });

    /* FILTRO MIN Y MAX */
    const botonFiltro = document.querySelector(".btn-filter");
    const minInput = document.getElementById("minPrecio");
    const maxInput = document.getElementById("maxPrecio");

    if (botonFiltro && minInput && maxInput) {
        botonFiltro.addEventListener("click", () => {
            let min = minInput.value;
            let max = maxInput.value;

            min = min ? parseFloat(min) : 0;
            max = max ? parseFloat(max) : Infinity;

            const productos = document.querySelectorAll(".product-card");

            productos.forEach(producto => {
                const precioElemento = producto.querySelector(".price");
                if (!precioElemento) return;

                const precioTexto = precioElemento.textContent;
                const precio = parseFloat(precioTexto.replace("$", ""));

                if (precio >= min && precio <= max) {
                    producto.style.display = "block";
                } else {
                    producto.style.display = "none";
                }
            });
        });
    }

    /* FORMULARIO DE CONTACTO */
    function saludoFamilia() {
        alert("✅ Registro exitoso\n\nGracias por suscribirte a Densai.\nPronto recibirás nuestras novedades.");
    }

    const formularioContacto = document.getElementById("form-contacto");

    if (formularioContacto) {
        formularioContacto.addEventListener("submit", function (e) {

            if (!formularioContacto.checkValidity()) {

                return;
            }

            e.preventDefault(); // CHECKvALIDITY DEJA QUE SALTE EL ERROR (REVISA TODOS LOS INPUTS) Y PREVENT DEFAULT FUNCIONA SOLO SI ES VÁLIDO 
            saludoFamilia();
            formularioContacto.reset();
        });
    }
    /* BARRA BUSCADOR */
    const productosDB = [
        // COMEDOR
        { nombre: "comedor minimalista", pagina: "comedor.html" },
        { nombre: "comedor moderno", pagina: "comedor.html" },
        { nombre: "comedor nórdico", pagina: "comedor.html" },
        { nombre: "mesa de comedor", pagina: "comedor.html" },
        { nombre: "set de comedor", pagina: "comedor.html" },
        { nombre: "comedor elegante", pagina: "comedor.html" },
        { nombre: "comedor compacto", pagina: "comedor.html" },
        { nombre: "mesa familiar", pagina: "comedor.html" },
        { nombre: "comedor industrial", pagina: "comedor.html" },

        // DORMITORIO
        { nombre: "canasto dalia", pagina: "dormitorio.html" },
        { nombre: "cojín relleno rayas", pagina: "dormitorio.html" },
        { nombre: "regal cortina blackout", pagina: "dormitorio.html" },
        { nombre: "juego de cubrecama franjas", pagina: "dormitorio.html" },
        { nombre: "haus forro para cojín franjas", pagina: "dormitorio.html" },
        { nombre: "haus canasto rectangular natural de hierro", pagina: "dormitorio.html" },
        { nombre: "haus cobija full sherpa jaquard", pagina: "dormitorio.html" },
        { nombre: "lampara pequeña negro para mesa", pagina: "dormitorio.html" },
        { nombre: "lámpara led usdb nulci blanco", pagina: "dormitorio.html" },

        // ELECTRODOMÉSTICOS
        { nombre: "olla de presión duo plus", pagina: "electrodomesticos.html" },
        { nombre: "olla multiuso ninja 12", pagina: "electrodomesticos.html" },
        { nombre: "microondas black n decker", pagina: "electrodomesticos.html" },
        { nombre: "licuadora 3 en 1", pagina: "electrodomesticos.html" },
        { nombre: "kitchen system", pagina: "electrodomesticos.html" },
        { nombre: "horno microondas", pagina: "electrodomesticos.html" },
        { nombre: "freido de aire chefman", pagina: "electrodomesticos.html" },
        { nombre: "batidora mini", pagina: "electrodomesticos.html" },
        { nombre: "batidora max", pagina: "electrodomesticos.html" },

        // TECNOLOGÍA
        { nombre: "audífonos q20i anc", pagina: "tecnologia.html" },
        { nombre: "dji mic mini wireless", pagina: "tecnologia.html" },
        { nombre: "cámara web s600 4k", pagina: "tecnologia.html" },
        { nombre: "router wifi 6e axe5400", pagina: "tecnologia.html" },
        { nombre: "galaxy watch 8", pagina: "tecnologia.html" },
        { nombre: "auriculares p31i", pagina: "tecnologia.html" },
        { nombre: "monitor curvo 34", pagina: "tecnologia.html" },
        { nombre: "monitor portátil 15.6", pagina: "tecnologia.html" },
        { nombre: "monitor ultraancho 34", pagina: "tecnologia.html" }
    ];

    /* BUSCADOR GLOBAL */

    function iniciarBuscador() {
        const inputBuscador = document.getElementById("buscador");
        const btnBuscar = document.getElementById("btnBuscar");

        function buscarProducto() {
            if (!inputBuscador) return;

            const texto = inputBuscador.value.toLowerCase().trim();
            if (!texto) return;

            const resultado = productosDB.find(p =>
                p.nombre.includes(texto)
            );

            if (resultado) {
                localStorage.setItem("busqueda", texto);
                window.location.href = resultado.pagina;
            } else {
                alert("❌ Producto no encontrado");
            }
        }

        if (btnBuscar && inputBuscador) {
            btnBuscar.addEventListener("click", buscarProducto);

            inputBuscador.addEventListener("keypress", (e) => {
                if (e.key === "Enter") {
                    buscarProducto();
                }
            });
        }
    }

    /*🎯 RESALTAR PRODUCTO*/

    function resaltarBusqueda() {
        const busquedaGuardada = localStorage.getItem("busqueda");

        if (!busquedaGuardada) return;

        const productos = document.querySelectorAll(".product-card");
        let encontrado = false;

        productos.forEach(producto => {
            const nombre = producto.dataset.nombre.toLowerCase();

            if (nombre.includes(busquedaGuardada)) {
                producto.style.display = "block";
                producto.style.border = "3px solid #722f37";
                producto.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });
                encontrado = true;
            } else {
                producto.style.display = "none"; // OCULTA EL RESTO 
            }
        });

        if (!encontrado) {
            alert("❌ No se encontró el producto en esta categoría");
        }

        localStorage.removeItem("busqueda");

    }
    iniciarBuscador();
    resaltarBusqueda();
});
