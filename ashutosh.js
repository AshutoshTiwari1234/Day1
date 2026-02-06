function addTask() {
    const taskInput = document.getElementById('taskInput');
    const taskList = document.getElementById('taskList');

    if (taskInput.value.trim() !== '') {
        const li = document.createElement('li');
        li.innerHTML = `${taskInput.value} <button onclick="deleteTask(this)">Delete</button>`;
        li.addEventListener('click', function() {
            this.classList.toggle('completed');
        });
        taskList.appendChild(li);
        taskInput.value = '';
    }
}

function deleteTask(button) {
    const li = button.parentElement;
    li.parentElement.removeChild(li);
}
