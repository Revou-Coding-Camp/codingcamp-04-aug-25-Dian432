const form       = document.getElementById('todo-form');
const inputText  = document.getElementById('todo-input');
const inputDate  = document.getElementById('todo-date');
const list       = document.getElementById('todo-list');
const filter     = document.getElementById('status-filter');
const search     = document.getElementById('search-input');
const themeToggle= document.getElementById('theme-toggle');

let todos = JSON.parse(localStorage.getItem('todos')) || [];

function renderTodos() {
  list.innerHTML = '';
  const status = filter.value;
  const term   = search.value.toLowerCase();

  todos
    .filter(t => (status === 'all') || (status === 'done') === t.done)
    .filter(t => t.text.toLowerCase().includes(term))
    .forEach(task => {
      const li = document.createElement('li');
      li.className = 'todo-item' + (task.done ? ' done' : '');
      li.innerHTML = `
        <div class="item-info">
          <strong>${task.text}</strong>
          <small>${task.date}</small>
        </div>
        <div class="item-actions">
          <button type="button" class="toggle-btn" data-id="${task.id}">✔️</button>
          <button type="button" class="delete-btn" data-id="${task.id}">🗑️</button>
        </div>
      `;
      list.appendChild(li);
    });
  localStorage.setItem('todos', JSON.stringify(todos));
}

form.addEventListener('submit', e => {
  e.preventDefault();
  todos.push({
    id: Date.now(),
    text: inputText.value.trim(),
    date: inputDate.value,
    done: false
  });
  inputText.value = '';
  renderTodos();
});

list.addEventListener('click', e => {
  const id = Number(e.target.dataset.id);
  if (e.target.classList.contains('delete-btn')) {
    todos = todos.filter(t => t.id !== id);
    renderTodos();
  }
  if (e.target.classList.contains('toggle-btn')) {
    todos = todos.map(t => t.id === id ? {...t, done: !t.done} : t);
    renderTodos();
  }
});

filter.addEventListener('change', renderTodos);
search.addEventListener('input', renderTodos);

themeToggle.addEventListener('click', () => {
  const newTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? '' : 'dark';
  document.documentElement.setAttribute('data-theme', newTheme);
});

renderTodos();