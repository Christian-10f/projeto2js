function calcular() {
    const valorVenda = parseFloat(document.getElementById("venda").value);
    const formaPagamento = document.getElementById("pagamento").value;

    if (isNaN(valorVenda) || valorVenda <= 0 || formaPagamento === "") {
        alert("Por favor, preencha todos os campos corretamente.");
        return;
    }

    let valorFinal = valorVenda;

    if (formaPagamento === "avista") {
        valorFinal = valorVenda * 0.95;
    }

    const confirmar = confirm(`O valor final da venda é R$ ${valorFinal.toFixed(2)}. Deseja confirmar a operação?`);

    const resultado = document.getElementById("resultado_venda");
    if (confirmar) {
        resultado.textContent = `R$ ${valorFinal.toFixed(2)} - Venda realizada com sucesso!`;
    } else {
        resultado.textContent = `R$ ${valorFinal.toFixed(2)} - Venda cancelada.`;
    }
}