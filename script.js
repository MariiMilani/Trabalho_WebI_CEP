document.getElementById('cepForm').addEventListener('submit', consultarCEP) // Adiciona o listener para ativar a função de consultar o CEP quando o usuário apertar o botão "Consultar CEP"

// Função para consultar o CEP, consumindo a API do ViaCEP
function consultarCEP(event) {
    event.preventDefault(); // Evita o envião padrão, por exemplo quando preciona o Tab

    let cepInput = document.getElementById('cep');
    let cep = cepInput.value.replace(/\D/g, ''); // Tira todos os char que não forem números

    if (cep.length === 8) {
        fetch(`https://viacep.com.br/ws/${cep}/json/`) // envia requisição para a API
            .then(response => response.json()) // recebe a resposta e converte para JSON
            .then(data => { // Atribui os dados recebidos para os campos do formulário
                if (!data.erro) {
                    document.getElementById('logradouro').value = data.logradouro;
                    document.getElementById('complemento').value = data.complemento;
                    document.getElementById('bairro').value = data.bairro;
                    document.getElementById('localidade').value = data.localidade;
                    document.getElementById('uf').value = data.uf;
                } else {
                    alert("CEP não encontrado.");
                    limparFormulario();
                }
            })
            .catch(error => { // Trata o erro
                console.error('Erro na consulta: ', error);
                alert("Erro ao consultar o CEP.");
            });
    } else { // Ativa caso o formato do CEP informado esteja fora do padrão
        alert("Formato de CEP inválido.");
        limparFormulario();
    }
};

// Função para limpar o formulário
function limparFormulario() {
    document.getElementById('logradouro').value = "";
    document.getElementById('complemento').value = "";
    document.getElementById('bairro').value = "";
    document.getElementById('localidade').value = "";
    document.getElementById('uf').value = "";
}