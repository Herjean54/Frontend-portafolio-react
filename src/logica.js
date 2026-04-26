const BASE_URL = "http://localhost:8080/api/experiencias";

// 1. CARGAR EXPERIENCIAS (FETCH GET)
async function cargarExperiencias() {
    try {
        const response = await fetch(BASE_URL);
        const data = await response.json();
        const lista = document.getElementById("lista-experiencias");
        
        // Si el elemento no existe en el DOM todavía, no hacemos nada
        if (!lista) return;
        
        lista.innerHTML = "";

        if (data.length === 0) {
            lista.innerHTML = `<p style="color:#9CA3AF">No hay experiencias registradas aún.</p>`;
            return;
        }

        data.forEach(exp => {
            lista.innerHTML += `
                <div class="card-experiencia">
                    <h3>${exp.empresa}</h3>
                    <h4>${exp.cargo}</h4>
                    <p>${exp.descripcion}</p>
                    <span class="card-anios">${exp.anioInicio} — ${exp.anioFin}</span>
                    <div class="botones-card">
                        <button class="btn-editar" onclick="editarExperiencia(${exp.id})">Editar</button>
                        <button class="btn-eliminar" onclick="eliminarExperiencia(${exp.id})">Eliminar</button>
                    </div>
                </div>`;
        });
    } catch (error) {
        console.error("Error conectando con la API:", error);
    }
}

// 2. GUARDAR O ACTUALIZAR (FETCH POST/PUT)
async function guardarExperiencia() {
    const id = document.getElementById("exp-id").value;
    const empresa = document.getElementById("exp-empresa").value.trim();
    const cargo = document.getElementById("exp-cargo").value.trim();
    const desc = document.getElementById("exp-descripcion").value.trim();
    const inicio = document.getElementById("exp-inicio").value;
    const fin = document.getElementById("exp-fin").value;

    if (!empresa || !cargo || !desc || !inicio || !fin) {
        alert("Por favor rellena todos los campos");
        return;
    }

    const body = { 
        empresa, 
        cargo, 
        descripcion: desc, 
        anioInicio: parseInt(inicio), 
        anioFin: parseInt(fin) 
    };

    const method = id ? "PUT" : "POST";
    const url = id ? `${BASE_URL}/${id}` : BASE_URL;

    try {
        await fetch(url, {
            method: method,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body)
        });
        cancelarEdicion();
        cargarExperiencias();
    } catch (error) {
        alert("Error al guardar la experiencia");
    }
}

// 3. EDITAR (Traer datos al formulario)
async function editarExperiencia(id) {
    try {
        const response = await fetch(`${BASE_URL}/${id}`);
        const exp = await response.json();

        document.getElementById("exp-id").value = exp.id;
        document.getElementById("exp-empresa").value = exp.empresa;
        document.getElementById("exp-cargo").value = exp.cargo;
        document.getElementById("exp-descripcion").value = exp.descripcion;
        document.getElementById("exp-inicio").value = exp.anioInicio;
        document.getElementById("exp-fin").value = exp.anioFin;

        document.getElementById("titulo-form").textContent = "Editar Experiencia";
        const btnCancel = document.getElementById("btn-cancelar");
        if (btnCancel) btnCancel.style.display = "block";
        
        // Hacer scroll al formulario
        document.getElementById("form-experiencia").scrollIntoView({ behavior: "smooth" });
    } catch (error) {
        console.error("Error al obtener la experiencia:", error);
    }
}

// 4. ELIMINAR (FETCH DELETE)
async function eliminarExperiencia(id) {
    if (!confirm("¿Seguro que deseas eliminar esta experiencia?")) return;
    try {
        await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
        cargarExperiencias();
    } catch (error) {
        console.error("Error al eliminar:", error);
    }
}

// 5. LIMPIAR FORMULARIO
function cancelarEdicion() {
    const form = document.getElementById("form-experiencia");
    if(form) form.reset();
    document.getElementById("exp-id").value = "";
    document.getElementById("titulo-form").textContent = "Agregar Experiencia";
    const btnCancel = document.getElementById("btn-cancelar");
    if (btnCancel) btnCancel.style.display = "none";
}

// INICIALIZACIÓN: Esperar a que el DOM esté listo
setTimeout(cargarExperiencias, 1000);

// EXPOSICIÓN GLOBAL: Para que los onclick de los botones funcionen en React
window.editarExperiencia = editarExperiencia;
window.eliminarExperiencia = eliminarExperiencia;
window.guardarExperiencia = guardarExperiencia;
window.cancelarEdicion = cancelarEdicion;