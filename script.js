// --- 1. LÓGICA DAS CURTIDAS (APENAS BOTÕES DENTRO DOS ARTIGOS) ---
const botoesCurtir = document.querySelectorAll(".btn-curtir");

botoesCurtir.forEach(function(botao) {
    let curtiu = false;
    botao.addEventListener("click", function() {
        let spanTexto = botao.querySelector("span");
        let contadorAtual = parseInt(spanTexto.textContent);
        
        if (!curtiu) {
            spanTexto.textContent = contadorAtual + 1;
            curtiu = true;
        } else {
            spanTexto.textContent = contadorAtual - 1;
            curtiu = false;
        }
    });
});

// --- 2. LÓGICA DO TEMA ESCURO / CLARO ---
const btnTemaEscuro = document.getElementById("toggle-theme");

// Função para atualizar o ícone do botão
function atualizarIcone(ehEscuro) {
    btnTemaEscuro.textContent = ehEscuro ? "☀️" : "🌙";
}

// Verifica se o usuário já salvou a preferência anteriormente
const temaSalvo = localStorage.getItem("tema_curitiba");

if (temaSalvo === "dark") {
    document.body.classList.add("tema-escuro");
    atualizarIcone(true);
} else {
    atualizarIcone(false);
}

// Evento de clique no botão do tema
btnTemaEscuro.addEventListener("click", function() {
    document.body.classList.toggle("tema-escuro");
    
    const ehModoEscuro = document.body.classList.contains("tema-escuro");
    
    // Salva no localStorage para não perder ao recarregar a página
    localStorage.setItem("tema_curitiba", ehModoEscuro ? "dark" : "light");
    
    // Troca o ícone (Sol para modo escuro, Lua para modo claro)
    atualizarIcone(ehModoEscuro);
});