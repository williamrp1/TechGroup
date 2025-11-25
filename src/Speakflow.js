const campoQuantidade = document.getElementById("campoQuantidade");
const quantidadeComprada = document.getElementById("quantidadeComprada");
const btnMais = document.getElementById("aumentar");
const btnMenos = document.getElementById("diminuir");
const btnComprar = document.getElementById("btnComprar");
const btnFechar = document.getElementById("btnFechar");
const alertaCompra = document.getElementById("alertaCompra");
const body = document.body;

let quantidade = parseInt(campoQuantidade.value) || 1;

// Atualiza o campo e a variável
function atualizarQuantidadeVisual() {
  campoQuantidade.value = quantidade;
}

// Botão +
btnMais.addEventListener("click", () => {
  quantidade++;
  atualizarQuantidadeVisual();
});

// Botão −
btnMenos.addEventListener("click", () => {
  if (quantidade > 1) {
    quantidade--;
    atualizarQuantidadeVisual();
  }
});

// Botão Comprar
btnComprar.addEventListener("click", () => {
  // Captura o valor atual do campo, mesmo se digitado manualmente
  quantidade = parseInt(campoQuantidade.value) || 1;
  quantidadeComprada.textContent = quantidade;
  alertaCompra.classList.remove("hidden");
  body.classList.add("overflow-hidden");
});
let quantidadeFinal = parseInt(campoQuantidade.value);
if (isNaN(quantidadeFinal) || quantidadeFinal < 1) {
  quantidadeFinal = 1;
}

// Botão Fechar
btnFechar.addEventListener("click", () => {
  alertaCompra.classList.add("hidden");
  body.classList.remove("overflow-hidden");
})
campoQuantidade.addEventListener("input", () => {
  let valor = campoQuantidade.value;

  // Remove tudo que não for número (permite apagar e digitar normalmente)
  valor = valor.replace(/[^0-9]/g, "");

  // Se estiver vazio, não força nada — deixa o usuário apagar
  campoQuantidade.value = valor;
});
