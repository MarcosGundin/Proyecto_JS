const VIDEOJUEGOS = [
    { id: 1, tipo: "acción", nombre: "God of War Ragnarök", consola: "Play5", precio: 69.99, disponible: true, compania: "Santa Monica Studio" },
    { id: 2, tipo: "aventura", nombre: "The Legend of Zelda: Tears of the Kingdom", consola: "Nintendo Switch", precio: 59.99, disponible: true, compania: "Nintendo" },
    { id: 3, tipo: "rol", nombre: "Elden Ring", consola: "Play5", precio: 49.99, disponible: false, compania: "FromSoftware" },
    { id: 4, tipo: "estrategia", nombre: "Civilization VI", consola: "XBOX Series X", precio: 39.99, disponible: true, compania: "2K Games" },
    { id: 5, tipo: "simulación", nombre: "The Sims 4", consola: "Play4", precio: 29.99, disponible: true, compania: "Electronic Arts" },
    { id: 6, tipo: "otros", nombre: "Minecraft", consola: "Nintendo Switch2", precio: 24.99, disponible: false, compania: "Mojang" }
];

// Opciones para el formulario
const TIPOS = ["acción", "aventura", "rol", "estrategia", "simulación", "otros"];
const CONSOLAS = ["Play5", "Play4", "Nintendo Switch", "Nintendo Switch2", "XBOX Series X"];
const COMPANIAS = ["Nintendo", "Electronic Arts", "2K Games", "FromSoftware", "Mojang"];

// ---------- TABLA ----------
function mostrarTabla(VIDEOJUEGOS) {
    let tabla = document.getElementById("tabla");

    let html = `
        <tr>
            <th></th>
            <th>ID</th>
            <th>Tipo</th>
            <th>Nombre</th>
            <th>Consola</th>
            <th>Precio</th>
            <th>Disponible</th>
            <th>Compañía</th>
        </tr>
    `;

    VIDEOJUEGOS.forEach(v => {
        html += `
            <tr>
                <td><input type="checkbox" class="chk" value="${v.id}"></td>
                <td>${v.id}</td>
                <td>${v.tipo}</td>
                <td>${v.nombre}</td>
                <td>${v.consola}</td>
                <td>${v.precio} €</td>
                <td>${v.disponible ? "Sí" : "No"}</td>
                <td>${v.compania}</td>
            </tr>
        `;
    });

    tabla.innerHTML = html;
}

// ---------- BOTÓN ESBORRA ----------
document.getElementById("btnEsborra").addEventListener("click", () => {
    const marcados = document.querySelectorAll(".chk:checked");

    marcados.forEach(chk => {
        const id = Number(chk.value);
        const pos = VIDEOJUEGOS.findIndex(v => v.id === id);
        if (pos !== -1) VIDEOJUEGOS.splice(pos, 1);
    });

    mostrarTabla(VIDEOJUEGOS);
});

// ---------- BOTÓN MODIFICA (sin funcionalidad) ----------
document.getElementById("btnModifica").addEventListener("click", () => {});

// ---------- BOTÓN CREA ----------
document.getElementById("btnCrea").addEventListener("click", mostrarFormulario);

function mostrarFormulario() {
    const cont = document.getElementById("formulario");
    if (document.getElementById("formNuevo")) return; // ya está abierto

    cont.innerHTML = `
        <h2>Nuevo videojuego</h2>
        <form id="formNuevo">
            <p>
                <label>ID: <input type="text" id="f_id"></label>
                <span class="error" id="e_id" style="color:red"></span>
            </p>
            <p>
                <label>Tipo:
                    <select id="f_tipo">
                        <option value="">-- Elige --</option>
                        ${TIPOS.map(t => `<option value="${t}">${t}</option>`).join("")}
                    </select>
                </label>
                <span class="error" id="e_tipo" style="color:red"></span>
            </p>
            <p>
                <label>Nombre: <input type="text" id="f_nombre"></label>
                <span class="error" id="e_nombre" style="color:red"></span>
            </p>
            <p>
                Consola:
                ${CONSOLAS.map(c => `
                    <label><input type="checkbox" name="f_consola" value="${c}"> ${c}</label>
                `).join("")}
                <span class="error" id="e_consola" style="color:red"></span>
            </p>
            <p>
                <label>Precio (€): <input type="number" id="f_precio" min="0" step="0.01"></label>
                <span class="error" id="e_precio" style="color:red"></span>
            </p>
            <p>
                Disponible:
                <label><input type="radio" name="f_disponible" value="true"> Sí</label>
                <label><input type="radio" name="f_disponible" value="false"> No</label>
                <span class="error" id="e_disponible" style="color:red"></span>
            </p>
            <p>
                <label>Compañía:
                    <select id="f_compania">
                        <option value="">-- Elige --</option>
                        ${COMPANIAS.map(c => `<option value="${c}">${c}</option>`).join("")}
                    </select>
                </label>
                <span class="error" id="e_compania" style="color:red"></span>
            </p>
            <button type="button" id="btnEnvia" disabled>Envia</button>
        </form>
    `;

    const form = document.getElementById("formNuevo");
    form.addEventListener("input", validarFormulario);
    form.addEventListener("change", validarFormulario);
    document.getElementById("btnEnvia").addEventListener("click", enviarFormulario);
}

// ---------- VALIDACIÓN ----------
function validarFormulario() {
    let valido = true;
    const set = (campo, msg) => {
        document.getElementById("e_" + campo).textContent = msg;
        if (msg) valido = false;
    };

    // ID: obligatorio, numérico y único
    const id = document.getElementById("f_id").value.trim();
    if (id === "") set("id", "Obligatorio");
    else if (!/^\d+$/.test(id)) set("id", "Debe ser numérico");
    else if (VIDEOJUEGOS.some(v => v.id === Number(id))) set("id", "Ya existe");
    else set("id", "");

    // Tipo
    set("tipo", document.getElementById("f_tipo").value === "" ? "Obligatorio" : "");

    // Nombre: solo letras y números, con o sin espacios
    const nombre = document.getElementById("f_nombre").value;
    if (nombre.trim() === "") set("nombre", "Obligatorio");
    else if (!/^[A-Za-z0-9\u00C0-\u017F ]+$/.test(nombre)) set("nombre", "Solo letras y números");
    else set("nombre", "");

    // Consola: al menos una
    const consolas = document.querySelectorAll('input[name="f_consola"]:checked');
    set("consola", consolas.length === 0 ? "Elige al menos una" : "");

    // Precio
    const precio = document.getElementById("f_precio").value;
    if (precio === "") set("precio", "Obligatorio");
    else if (Number(precio) < 0) set("precio", "No puede ser negativo");
    else set("precio", "");

    // Disponible
    const disp = document.querySelector('input[name="f_disponible"]:checked');
    set("disponible", disp ? "" : "Obligatorio");

    // Compañía
    set("compania", document.getElementById("f_compania").value === "" ? "Obligatorio" : "");

    document.getElementById("btnEnvia").disabled = !valido;
    return valido;
}

// ---------- ENVIAR ----------
function enviarFormulario() {
    if (!validarFormulario()) return;

    const consolas = Array.from(document.querySelectorAll('input[name="f_consola"]:checked'))
        .map(c => c.value);

    const nuevo = {
        id: Number(document.getElementById("f_id").value.trim()),
        tipo: document.getElementById("f_tipo").value,
        nombre: document.getElementById("f_nombre").value.trim(),
        consola: consolas.join(", "),
        precio: Number(document.getElementById("f_precio").value),
        disponible: document.querySelector('input[name="f_disponible"]:checked').value === "true",
        compania: document.getElementById("f_compania").value
    };

    VIDEOJUEGOS.push(nuevo);

    document.getElementById("formulario").innerHTML = ""; // desaparece el formulario
    mostrarTabla(VIDEOJUEGOS);
}