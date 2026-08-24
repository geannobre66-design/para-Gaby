let tela = document.getElementById("tela");
let botao = document.getElementById("botao");

let etapas = [
    "🔴 ERROR 404\n",

    "Arquivo suspeito encontrado...\n",

    "ex_namorada.exe detectado.\n",

    "Iniciando diagnóstico...\n",

    "████████████████░░░░ 82%\n",

    "Procurando problemas...\n",

    "✓ Teimosia encontrada\n",

    "✓ Saudade encontrada\n",

    "✓ Falta de juízo encontrada\n",

    "✓ Vontade de falar besteira encontrada\n",

    "████████████████████ 100%\n",

    "DIAGNÓSTICO CONCLUÍDO.\n",

    "Resultado:\n",

    "VOCÊ ESTÁ 100% SUSPEITA. 😂"
];

let indice = 0;


function mostrarEtapa() {

    if (indice < etapas.length) {

        tela.innerHTML += etapas[indice];

        indice++;

        setTimeout(mostrarEtapa, 900);

    } else {

        botao.style.display = "block";

    }

}


mostrarEtapa();


botao.addEventListener("click", function() {

    tela.innerHTML = "";

    botao.style.display = "none";

    setTimeout(function() {

        tela.innerHTML =
            "🚨 CALMA 🚨\n\n" +
            "Seu celular NÃO foi infectado.\n\n" +
            "Foi só uma brincadeira que eu fiz pra te perturbar KKKKKKK 😂\n\n" +
            "Mas admita...\n\n" +
            "você ficou curiosa. 👀";

    }, 500);

});