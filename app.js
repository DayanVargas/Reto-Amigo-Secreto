// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

// variables
let nombresAmigos = [];

function agregarAmigo() {
    const input = document.getElementById('amigo');
    const nombre = input.value.trim();
    if (nombre) {
        nombresAmigos.push(nombre);
        mostrarNombres();
        input.value = '';
    } else {
        alert('Por favor, ingresa un nombre válido.');
    }
}

function mostrarNombres() {
    const lista = document.getElementById('lista-amigos');
    lista.innerHTML = '';
    nombresAmigos.forEach(function(nombre) {
        const li = document.createElement('li');
        li.textContent = nombre;
        lista.appendChild(li);
    });
}


function sortearAmigo() {
    if (nombresAmigos.length === 0) {
        alert('Agrega al menos un amigo para sortear.');
        return;
    }
    const indice = Math.floor(Math.random() * nombresAmigos.length);
    const nombreSorteado = nombresAmigos[indice];

    // Mostrar el resultado en la lista con id "resultado"
    const resultado = document.getElementById('resultado');
    resultado.innerHTML = `<li>El amigo secreto sorteado es: ${nombreSorteado}</li>`;
}

