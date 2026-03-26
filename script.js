script.js
document.addEventListener("DOMContentLoaded", () => {
    const formulario = document.getElementById('miFormulario');
    const campoNombre = document.getElementById('nombre');
    const campoEmail = document.getElementById('email');
    const campoMensaje = document.getElementById('mensaje');
    const mensajeResultado = document.getElementById('resultadoEnvio');
    const btnEnviar = document.getElementById('btnEnviar');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // --- PROMESA: Simulación de envío al servidor ---
    function enviarDatosSimulados() {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const exito = Math.random() > 0.3; // 70% de probabilidad de éxito
                if (exito) {
                    resolve("¡Datos enviados con éxito al servidor!");
                } else {
                    reject("Error 500: Falló la conexión con el servidor. Intente nuevamente.");
                }
            }, 2000); // Espera artificial de 2 segundos
        });
    }

    // --- EVENTO 1: Interceptar el Submit del formulario ---
    formulario.addEventListener('submit', async (evento) => {
        evento.preventDefault(); // Evita que la página se recargue
        
        mensajeResultado.textContent = ""; // Limpia mensajes previos

        const nombre = campoNombre.value.trim();
        const email = campoEmail.value.trim();
        const mensaje = campoMensaje.value.trim();

        // Validación 1: Campos obligatorios
        if (nombre === "" || email === "" || mensaje === "") {
            mensajeResultado.textContent = "Por favor, completa todos los campos obligatorios.";
            mensajeResultado.style.color = "red";
            return; // Detiene la ejecución si hay campos vacíos
        }

        // Validación 2: Formato de correo electrónico
        if (!emailRegex.test(email)) {
            mensajeResultado.textContent = "Por favor, ingresa un correo válido (ej: usuario@dominio.com).";
            mensajeResultado.style.color = "orange";
            return; 
        }

        // --- CONTROL DE FLUJO Y MANEJO DE ERRORES ASÍNCRONOS ---
        try {
            btnEnviar.disabled = true; // Deshabilita el botón para evitar envíos dobles
            mensajeResultado.textContent = "Enviando datos de forma segura...";
            mensajeResultado.style.color = "#007bff";

            // Consumo de la promesa
            const respuesta = await enviarDatosSimulados();

            mensajeResultado.textContent = respuesta;
            mensajeResultado.style.color = "green";
            formulario.reset(); // Limpia los campos tras un envío exitoso

        } catch (error) {
            // Captura el rechazo (reject) de la promesa
            mensajeResultado.textContent = error;
            mensajeResultado.style.color = "red";
        } finally {
            btnEnviar.disabled = false; // Reactiva el botón independientemente del resultado
        }
    });

    // --- EVENTO 2: Validación en tiempo real ---
    campoEmail.addEventListener('input', () => {
        // Borra el mensaje de error visualmente si el usuario corrige el formato del correo
        if (emailRegex.test(campoEmail.value)) {
            if (mensajeResultado.style.color === "orange") {
                mensajeResultado.textContent = ""; 
            }
        }
    });
});