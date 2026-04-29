document.addEventListener("DOMContentLoaded", () => {

  const tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

  const resumo = document.getElementById("resumo");
  const totalEl = document.getElementById("total");

  let totalFinal = 0;

  if (tarefas.length === 0) {
    resumo.innerHTML = "<p>Nenhuma tarefa adicionada.</p>";
    totalEl.innerText = "R$ 0,00";
    return;
  }

  tarefas.forEach(t => {
    const valor = Number(t.total);

    resumo.innerHTML += `
      <div class="item">
        <span>${t.nome}</span>
        <span>${valor.toLocaleString('pt-BR', {
          style: 'currency',
          currency: 'BRL'
        })}</span>
      </div>
    `;

    totalFinal += valor;
  });

  totalEl.innerText = totalFinal.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });

});

function voltar() {
  window.location.href = "index.html";
}