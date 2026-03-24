const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const list = document.getElementById('todo-list');
const emptyMsg = document.getElementById('empty-msg');
const themeToggle = document.getElementById('theme-toggle');

// Initialize theme from localStorage
const initializeTheme = () => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.body.classList.toggle('dark-mode', savedTheme === 'dark');
    updateToggleIcon();
};

// Update toggle icon based on current theme
const updateToggleIcon = () => {
    const isDarkMode = document.body.classList.contains('dark-mode');
    themeToggle.textContent = isDarkMode ? '☀️' : '🌙';
};

// Theme toggle listener
themeToggle.addEventListener('click', () => {
    const isDarkMode = document.body.classList.toggle('dark-mode');
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
    updateToggleIcon();
});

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

// Initialize theme on page load
initializeTheme();