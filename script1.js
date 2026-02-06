document.addEventListener('DOMContentLoaded', () => {
    const inputField = document.getElementById('todo-input');
    const addButton = document.getElementById('add-btn');
    const todoList = document.getElementById('todo-list');

    // Function to create a new todo item
    function createTodoItem(task) {
        const li = document.createElement('li');
        li.textContent = task;

        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Delete';
        deleteButton.classList.add('delete-btn');
        deleteButton.onclick = () => li.remove();

        li.appendChild(deleteButton);

        // Toggle completion
        li.onclick = () => {
            li.classList.toggle('completed');
        };

        return li;
    }

    // Event listener for the 'Add Task' button
    addButton.addEventListener('click', () => {
        const task = inputField.value.trim();
        if (task !== '') {
            const todoItem = createTodoItem(task);
            todoList.appendChild(todoItem);
            inputField.value = ''; // Clear input field
        }
    });

    // Optional: Allow pressing Enter to add a task
    inputField.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addButton.click();
        }
    });
});
