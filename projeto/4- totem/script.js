function adicionarAcompanhamentos() {
    if (document.getElementById("acompanhamentos")) return;

    const form = document.querySelector("form");

    const div = document.createElement("div");
    div.id = "acompanhamentos";
    div.innerHTML = `
        <p>Escolha até 5 acompanhamentos (R$2,00 cada):</p>
        <label><input type="checkbox" value="Maionese"> Maionese</label><br>
        <label><input type="checkbox" value="Carne"> Carne</label><br>
        <label><input type="checkbox" value="Queijo"> Queijo</label><br>
        <label><input type="checkbox" value="Bacon"> Bacon</label><br>
        <label><input type="checkbox" value="Salada"> Salada</label><br>
    `;
    form.appendChild(div);
}

function finalizar() {
    const sanduicheSelect = document.getElementById("sanduiche");
    const sanduiche = sanduicheSelect.value;

    if (!sanduiche) {
        alert("Por favor, selecione um sanduíche.");
        return;
    }

    const precosSanduiche = {
        frango: 10.00,
        carne: 15.00,
        atum: 21.00,
        ovo: 20.00
    };

    let total = precosSanduiche[sanduiche];
    let pedido = `Sanduíche: ${sanduicheSelect.options[sanduicheSelect.selectedIndex].text}`;

    const acompanhamentosDiv = document.getElementById("acompanhamentos");
    if (acompanhamentosDiv) {
        const selecionados = acompanhamentosDiv.querySelectorAll("input[type='checkbox']:checked");

        if (selecionados.length > 5) {
            alert("Você pode escolher no máximo 5 acompanhamentos.");
            return;
        }

        if (selecionados.length > 0) {
            pedido += "\nAcompanhamentos:";
            selecionados.forEach(item => {
                pedido += `\n- ${item.value}`;
                total += 2.00;
            });
        }
    }

    const totalElement = document.getElementById("total");
    totalElement.textContent = `${total.toFixed(2)} — ${pedido.replace(/\n/g, ' | ')}`;
}