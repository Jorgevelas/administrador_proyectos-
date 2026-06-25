const modal = document.getElementById("modal");
const table = document.getElementById("projectTable");
const search = document.getElementById("search");

let editIndex = null;

let proyectos =
    JSON.parse(localStorage.getItem("proyectos")) || [

        {
            nombre: "API Integración",
            estado: "En Proceso",
            responsable: "Juan P.",
            fecha: "2024-12-29"
        },

        {
            nombre: "Desarrollo Web",
            estado: "Pendiente",
            responsable: "María L.",
            fecha: "2024-12-29"
        },

        {
            nombre: "Base de Datos",
            estado: "Completado",
            responsable: "Juan P.",
            fecha: "2024-12-29"
        }

    ];

document
    .getElementById("openModal")
    .onclick = () => modal.style.display = "flex";

document
    .getElementById("openModal2")
    .onclick = () => modal.style.display = "flex";

function cerrarModal() {
    modal.style.display = "none";
    limpiar();
}

function guardarProyecto() {

    const nombre =
        document.getElementById("nombre").value;

    const estado =
        document.getElementById("estado").value;

    const responsable =
        document.getElementById("responsable").value;

    const fecha =
        document.getElementById("fecha").value;

    if (!nombre || !responsable || !fecha) {
        alert("Completa todos los campos");
        return;
    }

    const proyecto = {
        nombre,
        estado,
        responsable,
        fecha
    };

    if (editIndex === null) {
        proyectos.push(proyecto);
    } else {
        proyectos[editIndex] = proyecto;
        editIndex = null;
    }

    guardarLocal();
    render();
    cerrarModal();
}

function render() {

    table.innerHTML = "";

    const filtro =
        search.value.toLowerCase();

    proyectos
        .filter(p =>
            p.nombre.toLowerCase().includes(filtro)
        )
        .forEach((p, index) => {

            let clase = "";

            if (p.estado === "Pendiente")
                clase = "pendiente";

            if (p.estado === "En Proceso")
                clase = "proceso";

            if (p.estado === "Completado")
                clase = "completado";

            table.innerHTML += `
<tr>
<td>${p.nombre}</td>

<td>
<span class="status ${clase}">
${p.estado}
</span>
</td>

<td>${p.responsable}</td>

<td>${p.fecha}</td>

<td>

<button
class="action-btn edit"
onclick="editar(${index})">
Editar
</button>

<button
class="action-btn delete"
onclick="eliminar(${index})">
Eliminar
</button>

</td>
</tr>
`;

        });
}

function editar(index) {

    const p = proyectos[index];

    document.getElementById("nombre").value =
        p.nombre;

    document.getElementById("estado").value =
        p.estado;

    document.getElementById("responsable").value =
        p.responsable;

    document.getElementById("fecha").value =
        p.fecha;

    editIndex = index;

    modal.style.display = "flex";
}

function eliminar(index) {

    if (confirm("¿Eliminar proyecto?")) {

        proyectos.splice(index, 1);

        guardarLocal();

        render();
    }
}

function guardarLocal() {

    localStorage.setItem(
        "proyectos",
        JSON.stringify(proyectos)
    );

}

function limpiar() {

    document.getElementById("nombre").value = "";
    document.getElementById("responsable").value = "";
    document.getElementById("fecha").value = "";
    document.getElementById("estado").selectedIndex = 0;
}

search.addEventListener("input", render);

render();