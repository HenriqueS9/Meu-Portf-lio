// ===== FORMULÁRIO DE CONTATO =====
 
// Pega os elementos da página que vamos usar
const formulario = document.getElementById("form-contato");
const campoNome = document.getElementById("nome");
const campoEmail = document.getElementById("email");
const campoMensagem = document.getElementById("mensagem");
const statusEnvio = document.getElementById("status-envio");
 
// Expressão regular simples para conferir o formato usuario@dominio.com
const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
 
// Mostra (ou limpa) a mensagem de erro de um campo
function mostrarErro(campo, idErro, texto) {
    document.getElementById(idErro).textContent = texto;
    // Marca o campo com borda vermelha só quando há erro
    campo.classList.toggle("campo-invalido", texto !== "");
}
 
// Valida os 3 campos e devolve true se estiver tudo certo
function validarFormulario() {
    let valido = true;
 
    // Nome: obrigatório
    if (campoNome.value.trim() === "") {
        mostrarErro(campoNome, "erro-nome", "Informe seu nome.");
        valido = false;
    } else {
        mostrarErro(campoNome, "erro-nome", "");
    }
 
    // E-mail: obrigatório e com formato válido
    if (campoEmail.value.trim() === "") {
        mostrarErro(campoEmail, "erro-email", "Informe seu e-mail.");
        valido = false;
    } else if (!formatoEmail.test(campoEmail.value.trim())) {
        mostrarErro(campoEmail, "erro-email", "E-mail inválido. Exemplo: usuario@dominio.com");
        valido = false;
    } else {
        mostrarErro(campoEmail, "erro-email", "");
    }
 
    // Mensagem: obrigatória
    if (campoMensagem.value.trim() === "") {
        mostrarErro(campoMensagem, "erro-mensagem", "Escreva sua mensagem.");
        valido = false;
    } else {
        mostrarErro(campoMensagem, "erro-mensagem", "");
    }
 
    return valido;
}
 
// Executa quando o usuário clica em "Enviar mensagem"
formulario.addEventListener("submit", function (evento) {
    evento.preventDefault(); // impede o envio real (a página não recarrega)
 
    statusEnvio.className = "";
    statusEnvio.textContent = "";
 
    if (!validarFormulario()) {
        // Há campos com problema: avisa o usuário
        statusEnvio.textContent = "Corrija os campos destacados e tente novamente.";
        statusEnvio.classList.add("falha");
        return;
    }
 
    // Simulação do envio: limpa os campos e mostra a confirmação
    formulario.reset();
    statusEnvio.textContent = "Mensagem enviada com sucesso!";
    statusEnvio.classList.add("sucesso");
});
 
 
// ===== MENU RESPONSIVO (hambúrguer no celular) =====
const botaoMenu = document.getElementById("btn-menu");
const listaMenu = document.getElementById("lista-menu");
 
// Abre ou fecha a lista de links ao clicar no botão ☰
botaoMenu.addEventListener("click", function () {
    const aberto = listaMenu.classList.toggle("aberto");
    botaoMenu.setAttribute("aria-expanded", aberto);
});
 
// Fecha o menu depois que o usuário escolhe uma seção
listaMenu.addEventListener("click", function (evento) {
    if (evento.target.tagName === "A") {
        listaMenu.classList.remove("aberto");
        botaoMenu.setAttribute("aria-expanded", "false");
    }
});
 

 