"use strict";

let tasks = [];

class TodoListService {
  data;
  listElement;

  constructor(data, listElement) {
    this.data = data;
    this.listElement = listElement;
  }

  render(filterType = "all") {
    this.listElement.innerHTML = "";
    if (this.data.length === 0) {
      const p = document.createElement("p");
      p.id = "start-message";
      p.innerText = "No new tasks";
      p.style.margin = "10px";
      this.listElement.append(p);
      return;
    }

    for (let index = 0; index < this.data.length; index++) {
      const task = this.data[index];

      if (filterType === "incomplete" && task.isDone) {
        continue;
      }

      const div = document.createElement("div");
      div.classList.add("task");
      if (task.isDone) div.classList.add("completed");
      div.dataset.id = index;

      const input = document.createElement("input");
      input.type = "checkbox";
      input.checked = task.isDone;
      input.addEventListener("click", () => this.toggleState(index, filterType));

      const p = document.createElement("p");
      p.innerText = task.text;

      const deleteBtn = document.createElement("button");
      deleteBtn.innerText = "X";
      deleteBtn.classList.add("delete-btn");
      deleteBtn.addEventListener("click", () => this.deleteTask(index, filterType));

      div.append(input, p, deleteBtn);
      this.listElement.append(div);
    }
  }

  add(taskText, filterType) {
    this.data.push({ text: taskText, isDone: false });
    this.save();
    this.render(filterType);
  }

  toggleState(index, filterType) {
    this.data[index].isDone = !this.data[index].isDone;
    this.save();
    this.render(filterType);
  }

  deleteTask(index, filterType) {
    this.data.splice(index, 1);
    this.save();
    this.render(filterType);
  }

  save() {
    window.localStorage.setItem("tasks", JSON.stringify(this.data));
  }
}

class TodoFormService {
  input;
  addBtn;
  service;
  filterType = "all";

  constructor(input, addBtn, showAllBtn, showIncompleteBtn, service) {
    this.input = input;
    this.addBtn = addBtn;
    this.service = service;

    this.addBtn.addEventListener("click", () => this.addTaskHandler());
    this.input.addEventListener("keydown", (e) => {
      if (e.code == "Enter") this.addTaskHandler();
    });

    showAllBtn.addEventListener("click", () => {
      this.filterType = "all";
      this.service.render(this.filterType);
    });

    showIncompleteBtn.addEventListener("click", () => {
      this.filterType = "incomplete";
      this.service.render(this.filterType);
    });
  }

  addTaskHandler() {
    if (this.input.value) {
      this.service.add(this.input.value, this.filterType);
      this.input.value = "";
    } else {
      alert("Enter task name");
    }
  }
}

const taskNameInput = document.querySelector("#task-name-input");
const addTaskButton = document.querySelector("#add-task-btn");
const showAllButton = document.querySelector("#show-all-btn");
const showNotCompletedButton = document.querySelector("#show-not-completed-btn");
const taskList = document.querySelector(".task-list");

if (window.localStorage.getItem("tasks"))
  tasks = JSON.parse(window.localStorage.getItem("tasks"));

const listService = new TodoListService(tasks, taskList);
listService.render();

const formService = new TodoFormService(
  taskNameInput,
  addTaskButton,
  showAllButton,
  showNotCompletedButton,
  listService
);