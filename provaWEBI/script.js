function adicionarTarefa() {
    const entrada = document.getElementById("entradaTarefa").value.trim();
    const lista = document.getElementById("listaTarefas");

    if (entrada !== "") {
        const item = document.createElement("li");
        item.className = "list-group-item d-flex justify-content-between align-items-center";
        item.textContent = entrada;
        item.id = "tarefaPendente"
        entrada.value = "";
        const deletar = document.createElement("button");
        deletar.className = "btn btn-danger";
        deletar.textContent = "Remover";
        deletar.onclick = function () {
            lista.removeChild(item);
        };
        item.appendChild(deletar);
        lista.appendChild(item);
    } else {
        alert("Por favor, digite uma tarefa.");
    }
}

// function atualizarLista(filtroAtual) {

//     if (filtroAtual = "todas") {
//         document.getElementById("todas").className = "btn btn-outline-secondary active"
//         document.getElementById("pendentes").className = "btn btn-outline-secondary"
//         document.getElementById("concluidas").className = "btn btn-outline-secondary"
//     }
//     if (filtroAtual = "pendentes") {
//         document.getElementById("todas").className = "btn btn-outline-secondary"
//         document.getElementById("pendentes").className = "btn btn-outline-secondary active"
//         document.getElementById("concluidas").className = "btn btn-outline-secondary"
//     }
//     if (filtroAtual  "concluidas") {
//         document.getElementById("todas").className = "btn btn-outline-secondary"
//         document.getElementById("pendentes").className = "btn btn-outline-secondary"
//         document.getElementById("concluidas").className = "btn btn-outline-secondary active"
//     }
// }

function atualizarListaTodas() {
    document.getElementById("todas").className = "btn btn-outline-secondary active";
    document.getElementById("pendentes").className = "btn btn-outline-secondary";
    document.getElementById("concluidas").className = "btn btn-outline-secondary";
    document.getElementById("tarefasPendentes").style.display = "none"

}
function atualizarListaPendentes() {
    document.getElementById("todas").className = "btn btn-outline-secondary";
    document.getElementById("pendentes").className = "btn btn-outline-secondary active";
    document.getElementById("concluidas").className = "btn btn-outline-secondary";
}
function atualizarListaConcluidas() {
    document.getElementById("todas").className = "btn btn-outline-secondary";
    document.getElementById("pendentes").className = "btn btn-outline-secondary";
    document.getElementById("concluidas").className = "btn btn-outline-secondary active";
}