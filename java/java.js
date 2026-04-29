let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

function salvar() {
  localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

function adicionarTarefa() {
  let nome = document.getElementById("tarefa").value.trim();
  let horas = Number(document.getElementById("horas").value);
  let valorHora = Number(document.getElementById("valorHora").value);
  let urgencia = document.getElementById("urgencia").value;

  if (!nome || !horas || !valorHora) {
    alert("Preencha tudo!");
    return;
  }

  let valorBase = horas * valorHora;
  let total = valorBase;
  let textoUrgencia = "";

  if (urgencia === "urgente") {
    total = valorBase * 1.2;
    textoUrgencia = "Urgência (+20%)";
  }
  else if (urgencia === "muito") {
    total = valorBase * 1.5;
    textoUrgencia = "Muita urgência (+50%)";
  }
  else {
    textoUrgencia = "Sem urgência";
  }

  tarefas.push({
    nome,
    horas,
    valorHora,
    total,
    urgencia: textoUrgencia
  });

  salvar();
  atualizarLista();

  document.getElementById("tarefa").value = "";
  document.getElementById("horas").value = "";
  document.getElementById("valorHora").value = "";
  document.getElementById("urgencia").value = "normal";
}

function atualizarLista() {
  let lista = document.getElementById("lista");
  if (!lista) return;

  lista.innerHTML = "";

  tarefas.forEach((t, i) => {
    lista.innerHTML += `
      <li>
        <span>
          ${t.nome} - ${t.horas}h (R$ ${Number(t.total).toFixed(2)}) <br>
          <small>${t.urgencia}</small>
        </span>
        <button onclick="removerTarefa(${i})">Remover</button>
      </li>
    `;
  });

  let totalDiv = document.getElementById("total");
  if (totalDiv) {
    let totalGeral = tarefas.reduce((acc, t) => acc + Number(t.total), 0);
    totalDiv.innerText = "R$ " + totalGeral.toFixed(2);
  }
}

function removerTarefa(index) {
  tarefas.splice(index, 1);
  salvar();
  atualizarLista();
}

function irParaOrcamento() {
  if (tarefas.length === 0) {
    alert("Adicione pelo menos uma tarefa!");
    return;
  }

  window.location.href = "pagina2.html";
}

document.addEventListener("DOMContentLoaded", atualizarLista);