const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const list = document.getElementById('todo-list');
const emptyMsg = document.getElementById('empty-msg');

const refreshEmptyMessage = () => {
    emptyMsg.style.display = list.children.length === 0 ? 'block' : 'none';
};

const createTodoItem = (text) => {
    const li = document.createElement('li');
    const span = document.createElement('span');
    span.textContent = text;
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.className = 'delete';

    deleteBtn.addEventListener('click', () => {
        list.removeChild(li);
        refreshEmptyMessage();
    });

    span.addEventListener('click', () => {
        li.classList.toggle('completed');
    });

    li.append(span, deleteBtn);
    return li;
};

const addTodo = () => {
    const task = input.value.trim();
    if (!task) return;
    const item = createTodoItem(task);
    list.appendChild(item);
    input.value = '';
    input.focus();
    refreshEmptyMessage();
};

addBtn.addEventListener('click', addTodo);
input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') addTodo();
});

refreshEmptyMessage();