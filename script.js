function addTask() {
    const desc = document.getElementById('taskInput').value;
    const priority = document.getElementById('priorityInput').value;
    const list = document.getElementById('taskList');

    if (desc === "") {
        alert("Descreva a tarefa!");
        return;
    }

    const li = document.createElement('li');
    
    // Estrutura exigida: Descrição + Prioridade + Botão de Concluir
    li.innerHTML = `
        <div class="info">
            <span class="texto-tarefa">${desc}</span>
            <span class="priority-tag">${priority}</span>
        </div>
        <div class="actions">
            <button onclick="toggleTask(this)" style="background: #e94560; color: white; margin-right: 5px;">✓</button>
            <button onclick="this.parentElement.parentElement.remove()" style="background: #555; color: white;">X</button>
        </div>
    `;

    list.appendChild(li);
    document.getElementById('taskInput').value = ""; // Limpa campo
}

function toggleTask(btn) {
    const item = btn.parentElement.parentElement;
    item.classList.toggle('completed');
    
    // Lógica para mostrar o status por escrito se quiser ser mais detalhista
    const statusMsg = item.classList.contains('completed') ? " (Concluída)" : "";
    console.log("Status atualizado: " + statusMsg);
}
