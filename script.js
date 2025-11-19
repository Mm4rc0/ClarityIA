  function gerarResumo() {
    let texto = document.getElementById("entrada").value.trim();
    let saida = document.getElementById("resultado");

    if (texto.length === 0) {
      saida.style.display = "block";
      saida.innerHTML = "Por favor, insira um texto primeiro.";
      return;
    }

    // Simulação de "resumo" para o protótipo
let palavras = texto.split(" ");
let resumo = palavras.slice(0, 40).join(" ") + (palavras.length > 40 ? "..." : "");


saida.style.display = "block";
saida.innerHTML = `<strong>Resumo gerado:</strong><br><br>${resumo}`;
}
