const convidados = [];

function cadastrarConvidados() {
    const input = document.getElementById("convidado");
    const nome = input.value.trim();

    if (nome === "") {
        alert("Por favor, digite o nome do convidado.");
        return;
    }

    if (convidados.length >= 10) {
        alert("A lista está cheia. Máximo de 10 convidados.");
        return;
    }

    convidados.push(nome);
    input.value = "";
    alert(`Convidado "${nome}" cadastrado com sucesso!`);
}

function removerConvidados() {
    if (convidados.length === 0) {
        alert("A lista está vazia.");
        return;
    }

    const nomeRemover = prompt("Digite o nome do convidado que deseja remover:");

    if (!nomeRemover) return;

    const index = convidados.indexOf(nomeRemover.trim());

    if (index === -1) {
        alert(`O nome "${nomeRemover}" não está na lista.`);
    } else {
        convidados.splice(index, 1);
        alert(`Convidado "${nomeRemover}" removido com sucesso.`);
    }
}

function verConvidados() {
    const lista = document.getElementById("lista_convidados");
    lista.innerHTML = "";

    if (convidados.length === 0) {
        alert("Nenhum convidado cadastrado.");
        return;
    }

    convidados.forEach(nome => {
        const item = document.createElement("li");
        item.textContent = nome;
        lista.appendChild(item);
    });
}