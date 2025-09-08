document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("produtos-container");
  
    fetch("produtos.json")
      .then(response => response.json())
      .then(produtos => {
        produtos.forEach(produto => {
          const div = document.createElement("div");
          div.className = "produto";
          div.innerHTML = `
            src="${produto.imagem}" alt="${produto.nome}" />
            <h3>${produto.nome}</h3>
            <p>${produto.descricao}</p>
            <p class="preco">R$ ${produto.preco.toFixed(2)}</p>
            <button onclick="comprar('${produto.nome}')">Comprar</button>
          `;
          container.appendChild(div);
        });
      })
      .catch(error => {
        console.error("Erro ao carregar os produtos:", error);
        container.innerHTML = "<p>Erro ao carregar produtos.</p>";
      });
  });
  
  function comprar(nome) {
    alert(`Você comprou: ${nome}`);
  }
  