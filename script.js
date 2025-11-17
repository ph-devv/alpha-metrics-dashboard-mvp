function calcularConversao() {
    // 1. O Gênio Adquire os Dados Necessários (Verifique se os IDs batem com o HTML!)
    const visitantesInput = document.getElementById('input-visitantes').value;
    const leadsInput = document.getElementById('input-leads').value;

    // Converte os dados para números para o cálculo
    const visitantes = parseInt(visitantesInput);
    const leads = parseInt(leadsInput);

    // 2. O Gênio Verifica a Integridade dos Dados
    if (isNaN(visitantes) || isNaN(leads) || visitantes < 0 || leads < 0) {
        alert("Dados Inválidos. Preencha AMBOS os campos com números positivos.");
        return; // Falha na integridade, para a execução.
    }
    
    // Evita divisão por zero para não quebrar o script
    let taxaConversao = 0;
    if (visitantes > 0) {
        taxaConversao = (leads / visitantes) * 100;
    }

    // 3. O Cálculo Frio é exibido
    document.getElementById('visitantes-valor').textContent = visitantes.toLocaleString('pt-BR');
    document.getElementById('leads-valor').textContent = leads.toLocaleString('pt-BR');
    
    // Formata o valor com 2 casas decimais e o símbolo de %
    document.getElementById('conversao-valor').textContent = taxaConversao.toFixed(2) + '%';
}

// Inicializa a simulação ao carregar a página (com os valores padrão)
calcularConversao();