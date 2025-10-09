// Declara a função como assíncrona para permitir uso de "await"
async function buscarDados() {
  try {
    // Faz a requisição ao Firebase
    const response = await fetch('https://teste-a9e01-default-rtdb.firebaseio.com/.json');
    const dados = await response.json();

    // Mostra no console o que o Firebase está retornando (útil para depuração)
    console.log("Dados recebidos:", dados);

    // Obtém os elementos do HTML pelos seus IDs
    const umidade = document.getElementById("umid");
    const temperatura = document.getElementById("temp");
    const nivel = document.getElementById("som");
    const distancia = document.getElementById("dist");

    // 🔒 Validação: verifica se o objeto existe antes de acessar
    if (dados && dados.Solo && dados.Solo.Monitoramento) {
      const monitoramento = dados.Solo.Monitoramento;

      // Atualiza o conteúdo HTML dos elementos com os valores atuais
      umidade.innerHTML = `${monitoramento.Umidade ?? "—"} %`;
      temperatura.innerHTML = `${monitoramento.Temperatura ?? "—"} °C`;
      distancia.innerHTML = `${monitoramento.Distancia ?? "—"} cm`;
      nivel.innerHTML = `${monitoramento.Ruido ?? "—"} dB`;
    } else {
      console.warn("Estrutura de dados inesperada:", dados);
    }

  } catch (erro) {
    console.error("Falha ao buscar dados do Firebase:", erro);
  }
}

// Executa a primeira busca imediatamente ao carregar a página
buscarDados();

// Atualiza automaticamente a cada 1 segundo (1000 ms)
setInterval(buscarDados, 1);
