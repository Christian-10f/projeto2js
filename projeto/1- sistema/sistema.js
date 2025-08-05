function calcular() {
    const alunosSemPCD = parseInt(document.getElementById("alunos").value) || 0;
    const alunosComPCD = parseInt(document.getElementById("alunos_pcd").value) || 0;

    const totalAlunos = alunosSemPCD + alunosComPCD;

    if (totalAlunos === 0) {
        alert("Por favor, insira valores válidos para realizar o cálculo.");
        return;
    }

    const percentualPCD = ((alunosComPCD / totalAlunos) * 100).toFixed(2);

    document.getElementById("total_alunos").textContent = totalAlunos;
    document.getElementById("percentual_pcd").textContent = percentualPCD;
}