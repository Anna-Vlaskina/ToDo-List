const taskForm = document.getElementById('taskForm');
const newTaskInput = document.getElementById('newTaskInput');
const searchTaskInput = document.getElementById('searchTaskInput');
const searchButton = document.getElementById('searchButton');
const counterValue = document.getElementById('counterValue');
const deleteAll = document.getElementById('deleteAll');
const taskList = document.getElementById('taskList');

let tasks = [];

// рендер списка

function renderTasks(list) {
  taskList.innerHTML = '';

  list.forEach(task => {
    const taskItem = document.createElement('li');
    taskItem.classList.add('item');

    taskItem.innerHTML = `
      <div class="container-item">
        <div class="container-task">
          <button class="button-item-done button-icon" type="button"></button>
          <span class="text-task">${task}</span>
        </div>
        <button class="button-item-dell task-delete button-icon" type="button"></button>
      </div>
    `;

    taskList.append(taskItem);
  });
}

// счетчик

function counter() {
  counterValue.textContent  = String(tasks.length);
}

// добавление новой задачи

function addNewTask() { 
  const text = newTaskInput.value.trim();

  tasks.push(text);

  renderTasks(tasks);

  newTaskInput.value = '';

  counter();
}

taskForm.addEventListener('submit', function(event) {
  event.preventDefault();

  const taskText = newTaskInput.value.trim();

  if (taskText) {
    addNewTask();
    newTaskInput.value = '';
  }
});

// удаление задачи

const taskDelete = document.querySelectorAll('.task-delete');

taskList.addEventListener('click', function(event) {
  if (event.target.classList.contains('task-delete')) {
    const taskItem = event.target.closest('li');

    const allTasks = Array.from(taskList.querySelectorAll('li'));
    const index = allTasks.indexOf(taskItem);

    tasks.splice(index, 1);

    taskItem.remove();

    counter();
  }
});

// удаление всех задач

deleteAll.addEventListener('click', function(event) {
  tasks = [];

  renderTasks(tasks);

  counter();
});

// поиск задачи 

function filterTasks() {
  const text = searchTaskInput.value.trim().toLowerCase();

  const filteredTasks = tasks.filter(task =>
    task.toLowerCase().includes(text)
  );

  renderTasks(filteredTasks);

  searchTaskInput.value = '';
}

searchButton.addEventListener('click', filterTasks);

// переключение стиля выполненной задачи

taskList.addEventListener('click', function(event) {
  if(event.target.classList.contains('button-item-done')) {
    const clickedButton = event.target;
    const text = clickedButton.nextElementSibling;
    clickedButton.classList.replace('button-item-done', 'button-item-done-check');
    text.classList.replace('text-task', 'text-task-check');
  } else {
    if(event.target.classList.contains('button-item-done-check')) {
      const clickedButton = event.target;
      const text = clickedButton.nextElementSibling;
      clickedButton.classList.replace('button-item-done-check', 'button-item-done');
      text.classList.replace('text-task-check', 'text-task');
    }
  }
});