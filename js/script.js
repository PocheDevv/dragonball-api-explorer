let personajesDB = [];

function obtenerPersonajes() {
    const personajes = document.getElementById("personajes");
    const p1 = document.getElementById("p1");
    const p2 = document.getElementById("p2");

    fetch("https://dragonball-api.com/api/characters?limit=10")
        .then(respuesta => {
            return respuesta.json();
        })
        .then(datos => {

            personajesDB = datos.items;

            for (let i = 0; i < personajesDB.length; i++) {

                personajes.innerHTML += `
                    <div class="card col-12 col-md-6 col-lg-3"> 
                        <img src="${personajesDB[i].image}" class="card-img-top">
                        <div class="card-body">
                            <h5 class="card-title">${personajesDB[i].name}</h5>
                            <p><strong>Raza:</strong> ${personajesDB[i].race}</p>
                            <p><strong>Género:</strong> ${personajesDB[i].gender}</p>
                            <p><strong>Base KI:</strong> ${personajesDB[i].ki}</p>
                            <p><strong>Total KI:</strong> ${personajesDB[i].maxKi}</p>
                            <p><strong>Afiliación:</strong> ${personajesDB[i].affiliation}</p>
                        </div>
                    </div>
                `;

                // llenar selects
                p1.innerHTML += `<option value="${i}">${personajesDB[i].name}</option>`;
                p2.innerHTML += `<option value="${i}">${personajesDB[i].name}</option>`;
            }
        })
        .catch(error => {
            personajes.innerHTML = `
                <h4 class="alert alert-danger text-center">
                    Error al cargar personajes
                </h4>
            `;
        });
}

// Convierte "60.000.000" → 60000000
function convertirKi(kiTexto) {
    return Number(kiTexto.replaceAll(".", ""));
}

function simular() {
    const i1 = document.getElementById("p1").value;
    const i2 = document.getElementById("p2").value;

    const ki1 = convertirKi(personajesDB[i1].ki);
    const ki2 = convertirKi(personajesDB[i2].ki);

    let mensaje = "";

    if (ki1 > ki2) {
        mensaje = personajesDB[i1].name + " gana la pelea 🥊";
    } else if (ki2 > ki1) {
        mensaje = personajesDB[i2].name + " gana la pelea 🥊";
    } else {
        mensaje = "Empate ⚡";
    }

    document.getElementById("resultado").innerHTML = `<h4>${mensaje}</h4>`;
}

// llamado a la función (como en clase)
obtenerPersonajes();
