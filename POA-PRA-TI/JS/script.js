const formulario = document.getElementById("cadastro");

if (formulario) {

    formulario.addEventListener("submit", function(event) {

        event.preventDefault();

        // Contagem de pontos
        let pontosEvento1 = 0;
        let pontosEvento2 = 0;

        // Captura todas as respostas selecionadas
        const respostas = new FormData(formulario);

        // Conta os pontos
        for (let resposta of respostas.values()) {

            if (resposta === "Evento 1") {
                pontosEvento1++;
            }

            if (resposta === "Evento 2") {
                pontosEvento2++;
            }
        }

        const resultado = document.getElementById("resultado");
        const textoResultado = document.getElementById("textoResultado");
        const eventosResultado = document.getElementById("eventosResultado");

        // Limpa resultados anteriores
        eventosResultado.innerHTML = "";

        // Função para apresentar cada evento
        function apresentarEvento(titulo, imagem, descricao, link) {

            const card = document.createElement("article");
            card.classList.add("resultado-card");

            const foto = document.createElement("img");
            foto.src = imagem;
            foto.alt = titulo;

            const nome = document.createElement("h3");
            nome.textContent = titulo;

            const texto = document.createElement("p");
            texto.textContent = descricao;

            const botao = document.createElement("a");
            botao.href = link;
            botao.textContent = "Conheça o evento";

            card.appendChild(foto);
            card.appendChild(nome);
            card.appendChild(texto);
            card.appendChild(botao);

            eventosResultado.appendChild(card);
        }

        // VERIFICAÇÃO DO RESULTADO

        if (pontosEvento1 > pontosEvento2) {

            textoResultado.textContent =
                "O Evento 1 recebeu mais pontos nas suas respostas! Esta é a nossa sugestão para você.";

            apresentarEvento(
                "Candlelight: As Quatro Estações de Vivaldi",
                "IMG/Evento1.png",
                "Um concerto à luz de velas com quarteto de cordas.",
                "index2.html"
            );

        }

        else if (pontosEvento2 > pontosEvento1) {

            textoResultado.textContent =
                "O Evento 2 recebeu mais pontos nas suas respostas! Esta é a nossa sugestão para você.";

            apresentarEvento(
                "Natal Alegre 2026",
                "IMG/Evento2.png",
                "Uma programação natalina com atrações para toda a família.",
                "index3.html"
            );

        }

        else {

            // EMPATE: APRESENTA OS DOIS EVENTOS

            textoResultado.textContent =
                "Tivemos um empate! Os dois eventos combinam com suas respostas. Confira as duas sugestões!";

            apresentarEvento(
                "Candlelight: As Quatro Estações de Vivaldi",
                "IMG/Evento1.png",
                "Um concerto à luz de velas com quarteto de cordas.",
                "index2.html"
            );

            apresentarEvento(
                "Natal Alegre 2026",
                "IMG/Evento2.png",
                "Uma programação natalina com atrações para toda a família.",
                "index3.html"
            );
        }

        // Mostra a área de resultado
        resultado.hidden = false;

        // Leva a pessoa até o resultado
        resultado.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

}


// =====================================
// 2. BOTÃO REFAZER FORMULÁRIO
// =====================================

const botaoRefazer = document.getElementById("refazer");

if (botaoRefazer) {

    botaoRefazer.addEventListener("click", function() {

        formulario.reset();

        document.getElementById("resultado").hidden = true;

        document.getElementById("eventosResultado").innerHTML = "";

        formulario.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    });

}


// =====================================
// 3. AUMENTAR E DIMINUIR A FONTE
// =====================================

const botaoFonte = document.getElementById("aumentarFonte");

// Recupera a preferência salva no navegador
if (localStorage.getItem("fonteGrande") === "sim") {
    document.body.classList.add("fonte-grande");
}

function atualizarBotaoFonte() {

    if (!botaoFonte) return;

    const fonteGrande = document.body.classList.contains("fonte-grande");

    botaoFonte.innerHTML = fonteGrande
        ? '<i class="fa-solid fa-text-height"></i> Diminuir letra'
        : '<i class="fa-solid fa-text-height"></i> Aumentar letra';

    botaoFonte.setAttribute("aria-pressed", fonteGrande);

}

atualizarBotaoFonte();

if (botaoFonte) {

    botaoFonte.addEventListener("click", function() {

        document.body.classList.toggle("fonte-grande");

        const fonteGrande = document.body.classList.contains("fonte-grande");

        localStorage.setItem(
            "fonteGrande",
            fonteGrande ? "sim" : "nao"
        );

        atualizarBotaoFonte();

    });

}


// =====================================
// 4. BARRA DE PESQUISA
// =====================================

const campoPesquisa = document.getElementById("pesquisar");
const botaoPesquisa = document.getElementById("btnPesquisar");

function pesquisarEventos() {

    if (!campoPesquisa) return;

    const termo = campoPesquisa.value
        .trim()
        .toLowerCase();

    const eventos = document.querySelectorAll(
        ".evento-card, .noticia"
    );

    let encontrados = 0;

    eventos.forEach(function(evento) {

        const conteudo = evento.textContent.toLowerCase();

        if (conteudo.includes(termo)) {

            evento.style.display = "";

            encontrados++;

        } else {

            evento.style.display = "none";

        }

    });

    const mensagem = document.getElementById("mensagemPesquisa");

    if (mensagem) {

        if (termo === "") {

            mensagem.textContent = "";

        } else if (encontrados > 0) {

            mensagem.textContent =
                encontrados + " resultado(s) encontrado(s).";

        } else {

            mensagem.textContent =
                "Nenhum evento encontrado. Tente pesquisar outro local ou atividade.";

        }

    }

}

// Pesquisa ao clicar no botão
if (botaoPesquisa) {

    botaoPesquisa.addEventListener("click", pesquisarEventos);

}

// Pesquisa ao pressionar Enter
if (campoPesquisa) {

    campoPesquisa.addEventListener("keydown", function(event) {

        if (event.key === "Enter") {

            event.preventDefault();

            pesquisarEventos();

        }

    });

}
