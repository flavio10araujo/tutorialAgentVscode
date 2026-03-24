const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const list = document.getElementById('todo-list');
const emptyMsg = document.getElementById('empty-msg');
const themeToggle = document.getElementById('theme-toggle');

// Initialize theme from localStorage
const initializeTheme = () => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.body.classList.toggle('dark-mode', savedTheme === 'dark');
};

// Theme toggle listener
themeToggle.addEventListener('click', () => {
    const isDarkMode = document.body.classList.toggle('dark-mode');
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
});

const refreshEmptyMessage = () => {
    emptyMsg.style.display = list.children.length === 0 ? 'flex' : 'none';
};

const createTodoItem = (text) => {
    const li = document.createElement('li');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'todo-checkbox';

    const span = document.createElement('span');
    span.textContent = text;

    const deleteBtn = document.createElement('button');
    deleteBtn.innerHTML = '<i class="fas fa-trash"></i>';
    deleteBtn.className = 'delete';
    deleteBtn.setAttribute('aria-label', 'Delete task');

    checkbox.addEventListener('change', () => {
        li.classList.toggle('completed', checkbox.checked);
    });

    deleteBtn.addEventListener('click', (e) => {
        e.preventDefault();
        li.style.animation = 'slideInLeft 0.3s ease-out reverse';
        setTimeout(() => {
            list.removeChild(li);
            refreshEmptyMessage();
        }, 300);
    });

    li.append(checkbox, span, deleteBtn);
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

// Initialize
refreshEmptyMessage();
initializeTheme();