
let taskInput = document.querySelector(".form-task");
let addBtn = document.querySelector('.button');
let taskList = document.querySelector('.task-list');

function addNewTask(event) {
    event.preventDefault();
    let task = taskInput.value;

    if (!task) return;
    // const newItem = document.createElement('li');
    // const input = document.createElement('input');
    // const deleteBtn = document.createElement('button');
    // newItem.className = 'task';
    // input.className = 'task_text';
    // deleteBtn.className = 'task_delete';

    // newItem.append(input);
    // newItem.append(deleteBtn);

    // newItem.querySelector('.task_text').value = "Apple!";

    // taskList.append(newItem);

    let newItem = document.querySelector('#template').cloneNode(true).content;
    console.log(newItem);
    newItem.querySelector('.task__text').value = task;
    newItem.querySelector('.task__delete').addEventListener('click', deleteTask);

    taskList.append(newItem);
    taskInput.value = '';
    taskInput.focus();
}

// addNewTask();

addBtn.addEventListener("click", addNewTask);

function deleteTask(event) {
    let target = event.target.parentElement;
    target.remove();
}