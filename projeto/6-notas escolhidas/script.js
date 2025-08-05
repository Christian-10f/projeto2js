const alunos = [];

function cadastrar() {
    const nome = document.getElementById("nome").value.trim();
    const primeiro = parseFloat(document.getElementById("primeiro").value);
    const segundo = parseFloat(document.getElementById("segundo").value);
    const terceiro = parseFloat(document.getElementById("terceiro").value);
    const quarto = parseFloat(document.getElementById("quarto").value);

    if (!nome || isNaN(primeiro) || isNaN(segundo) || isNaN(terceiro) || isNaN(quarto)) {
        alert("Por favor, preencha todos os campos corretamente.");
        return;
    }

    const media = (primeiro + segundo + terceiro + quarto) / 4;
    let status = "";

    if (media >= 7) {
        status = "Aprovado";
    } else if (media >= 4) {
        status = "Em Recuperação";
    } else {
        status = "Reprovado";
    }

    alunos.push({ nome, media, status });

    document.getElementById("nome").value = "";
    document.getElementById("primeiro").value = "";
    document.getElementById("segundo").value = "";
    document.getElementById("terceiro").value = "";
    document.getElementById("quarto").value = "";

    alert(`Aluno "${nome}" cadastrado com status: ${status}`);
}

function fazerRelatorio() {
    const lista = document.getElementById("lista_alunos");
    lista.innerHTML = "";

    if (alunos.length === 0) {
        alert("Nenhum aluno cadastrado.");
        return;
    }

    alunos.forEach(aluno => {
        const item = document.createElement("li");
        item.textContent = `${aluno.nome} - ${aluno.status} (Média: ${aluno.media.toFixed(2)})`;
        lista.appendChild(item);
    });
}