const todoForm = document.getElementById('todoForm');
const todoInput = document.getElementById('todoInput');
const todoList = document.getElementById('todoList');
const emptyMessage = document.getElementById('emptyMessage');
const taskCount = document.getElementById('taskCount');

let tasks = [];

todoForm.addEventListener('submit', function (event) {
  event.preventDefault();

  const taskTitle = todoInput.value.trim();
  if (taskTitle === '') {
    todoInput.focus();
    return;
  }

  tasks.push({
    id: Date.now(),
    title: taskTitle,
    completed: false
  });

  todoInput.value = '';
  renderTasks();
  todoInput.focus();
});

function renderTasks() {
  todoList.innerHTML = '';

  tasks.forEach(function (task) {
    const listItem = document.createElement('li');
    listItem.className = task.completed ? 'todo-item completed' : 'todo-item';

    const statusDot = document.createElement('span');
    statusDot.className = 'status-dot';

    const taskText = document.createElement('span');
    taskText.className = 'todo-text';
    taskText.textContent = task.title;
    taskText.title = 'برای خط زدن یا برداشتن خط، کلیک کنید';
    taskText.addEventListener('click', function () {
      toggleTask(task.id);
    });

    const deleteButton = document.createElement('button');
    deleteButton.className = 'delete-button';
    deleteButton.type = 'button';
    deleteButton.textContent = 'حذف';
    deleteButton.setAttribute('aria-label', `حذف ${task.title}`);
    deleteButton.addEventListener('click', function () {
      deleteTask(task.id);
    });

    listItem.append(statusDot, taskText, deleteButton);
    todoList.appendChild(listItem);
  });

  emptyMessage.hidden = tasks.length > 0;
  taskCount.textContent = `${toPersianNumber(tasks.length)} کار`;
}

function toggleTask(taskId) {
  tasks = tasks.map(function (task) {
    if (task.id === taskId) {
      return { ...task, completed: !task.completed };
    }
    return task;
  });
  renderTasks();
}

function deleteTask(taskId) {
  tasks = tasks.filter(function (task) {
    return task.id !== taskId;
  });
  renderTasks();
}

function toPersianNumber(number) {
  return number.toLocaleString('fa-IR');
}

renderTasks();
