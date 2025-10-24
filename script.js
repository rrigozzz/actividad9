function iniciarSesion() {
    let usuario = document.getElementById("usuario").value;
    let contrasena = document.getElementById("contrasena").value;

    if (usuario === "alumno" && contrasena === "2025") {
        alert("Bienvenido " + usuario + " 👋");
        document.getElementById("login").style.display = "none";
        document.getElementById("facturador").style.display = "block";
    } else {
        alert("Usuario o contraseña incorrectos ❌");
    }
}

// ===== GENERAR FACTURA =====
function generarFactura() {
    let productos = document.getElementsByClassName("producto");
    let cantidad = parseInt(document.getElementById("cantidad").value);
    let envio = document.querySelector('input[name="zona"]:checked').value;

    let subtotal = 0;
    let listaProductos = "";

    // Bucle for para recorrer los productos seleccionados
    for (let i = 0; i < productos.length; i++) {
        if (productos[i].checked) {
            subtotal += parseFloat(productos[i].value) * cantidad;
            listaProductos += "- " + productos[i].nextSibling.textContent.trim() + " x" + cantidad + "\n";
        }
    }

    if (subtotal === 0) {
        alert("Por favor seleccione al menos un producto.");
        return;
    }

    let iva = subtotal * 0.12;
    let total = subtotal + iva + parseFloat(envio);

    let resultado = "===== FACTURA =====\n";
    resultado += listaProductos;
    resultado += "\nSubtotal: Q" + subtotal.toFixed(2);
    resultado += "\nIVA (12%): Q" + iva.toFixed(2);
    resultado += "\nEnvío: Q" + envio;
    resultado += "\n----------------------";
    resultado += "\nTOTAL A PAGAR: Q" + total.toFixed(2);
    resultado += "\n======================";

    document.getElementById("resultado").value = resultado;
}

// ===== LIMPIAR CAMPOS =====
function limpiarCampos() {
    let productos = document.getElementsByClassName("producto");
    for (let i = 0; i < productos.length; i++) {
        productos[i].checked = false;
    }

    document.getElementById("cantidad").value = "1";
    document.querySelector('input[name="zona"][value="10"]').checked = true;
    document.getElementById("resultado").value = "";
}

// ===== CERRAR SESIÓN =====
function cerrarSesion() {
    let confirmar = confirm("¿Desea cerrar sesión?");
    if (confirmar) {
        document.getElementById("facturador").style.display = "none";
        document.getElementById("login").style.display = "block";
        document.getElementById("usuario").value = "";
        document.getElementById("contrasena").value = "";
    }
}