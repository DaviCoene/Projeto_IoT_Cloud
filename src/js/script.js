// Declara a função como assíncrona
async function buscarDados() {
    try {
      const response = await fetch('https://teste-a9e01-default-rtdb.firebaseio.com/.json');
      const dados = await response.json();
  
      // DICA: Use console.log para ver exatamente o que a API retornou.
      // Aperte F12 no navegador para ver o resultado no console.
      console.log(dados);
  
      // Pega os elementos da tela
      const umidade = document.getElementById("umid");
      const temperatura = document.getElementById("temp");
      const nivel = document.getElementById("som");
      const distancia = document.getElementById("dist");
  
      // Acessa os dados recebidos e atualiza o HTML
      // Cuidado com letras maiúsculas/minúsculas. Deve ser igual ao que está no Firebase.
      umidade.innerHTML = dados.Solo.Monitoramento.Umidade + " %";
      temperatura.innerHTML = dados.Solo.Monitoramento.Temperatura + " °C";
      distancia.innerHTML = dados.Solo.Monitoramento.Distancia + " cm";
      nivel.innerHTML = dados.Solo.Monitoramento.Ruido + " db";
  
    } catch (erro) {
      console.error("Falha ao buscar dados:", erro);
      // Adicione aqui uma mensagem de erro para o usuário, se desejar
    }
  }
  
  // Chama a função para que ela seja executada
  buscarDados();