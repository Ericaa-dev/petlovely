//Seleciona a janela modal
const modalProduto = document.getElementById("modalProduto");

//Detecta quando a janela começa a abrir

modalProduto.addEventListener("show.bs.modal", function (event) {

    // Identifica o botão clicado
    const botao = event.relatedTarget;

    // Recupera as informações do produto
    const titulo = botao.getAttribute("data-titulo");
    const descricao = botao.getAttribute("data-descricao");
    const preco = botao.getAttribute("data-preco");

    // Exibe as informações na janela
    document.getElementById("nomeProduto").textContent = titulo;
    document.getElementById("descricaoProduto").textContent = descricao;
    document.getElementById("precoProduto").textContent = preco;

});

const campoData = document.getElementById("data");

const hoje = new Date();
const ano = hoje.getFullYear();
const mes = String(hoje.getMonth() + 1).padStart(2, "0");
const dia = String(hoje.getDate()).padStart(2, "0");

campoData.min = `${ano}-${mes}-${dia}`;

const formulario = document.getElementById("formAgendamento");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nomeCliente").value;
    const sexo = document.getElementById("sexo").value;
    const pet = document.getElementById("nomePet").value;
    const servico = document.getElementById("servico").value;
    const data = document.getElementById("data").value;
    const horario = document.getElementById("horario").value;

    alert(
        "Agendamento realizado com sucesso!\n\n" +
        "Cliente: " + nome +
        "\nSexo: " + sexo +
        "\nPet: " + pet +
        "\nServiço: " + servico +
        "\nData: " + data +
        "\nHorário: " + horario
    );

    formulario.reset();
});