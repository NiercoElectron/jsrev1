// criar um array vazio para armazenar as tarefas
let tarefas = [];

// criar funcao para verificar se o campo de entrada de texto esta vazio
function verificarCampoVazio(input) {
    return input.value.trim() === '';
}

// funcao que cai adicionar uma nova tarefa no array

function adicionarTarefa() {
    const tarefa = document.getElementById('task');
    if (verificarCampoVazio(tarefa)) {
        alert('O campo de tarefa não pode estar vazio!');
    } else {
        tarefas.push(tarefa.value.trim());
        tarefa.value = '';
        tarefa.focus();
        console.log(tarefas);
    }

    listarTarefas();

}

function listarTarefas() {
    const listarElemento = document.getElementById('lista') 
    listarElemento.innerHTML = tarefas

    .map((tarefa, index) => `<li>${tarefa} <button onclick='removerItem(${index})'>X</button></li>`)
    .join('');
}

function removerItem(index) {
    tarefas.splice(index, 1);
    listarTarefas();
}