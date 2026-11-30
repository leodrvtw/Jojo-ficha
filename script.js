// ATRIBUTOS DO PERSONAGEM

const atributos = [
    "Força física 8",
    "Destreza 7",
    "Velocidade 0",
    "Furtividade 0",
    "Intelecto 5",
    "Concentração 7",
    "Resistência 7",
    "Vontade 7",
    "Intimidação 0",
    "Carisma 4",
    "Observação 5"
];

// CRIANDO OS ATRIBUTOS NA TELA

const lista = document.getElementById(
    "listaAtributos"
);

atributos.forEach((nome, indice) => {

    const linha = document.createElement("div");

    linha.className = "atributo";

    linha.innerHTML = `
        <label>${nome}</label>

        <input
            type="number"
            min="0"
            max="10"
            value="0"
            class="valorAtributo"
            onchange="atualizarPontos()"
        >
    `;

    lista.appendChild(linha);

});

// CALCULANDO OS PONTOS

function atualizarPontos() {

    const campos = document.querySelectorAll(
        ".valorAtributo"
    );

    let total = 0;

    campos.forEach(campo => {

        let valor = Number(campo.value);

        if (valor < 0 || valor > 10 || !Number.isInteger(valor)) {
            campo.value = Math.max(0, Math.min(10, Math.floor(valor) || 0));
        }

        total += Number(campo.value);

    });

    document.getElementById(
        "pontosUsados"
    ).textContent = total;

}

// INVENTÁRIO

function adicionarItem() {

    const campo = document.getElementById(
        "novoItem"
    );

    const nome = campo.value.trim();

    if (nome === "") return;

    const item = document.createElement("li");

    item.textContent = nome;

    document.getElementById(
        "listaInventario"
    ).appendChild(item);

    campo.value = "";

}
