"use strict";

class Task {
  constructor(text) {
    this.text = text;
    this.isDone = false;
  }
}

let dataService = {
  url: "https://jsonplaceholder.typicode.com/todos",

  get allTasks() {
    return fetch(this.url)
      .then((response) => {
        if (response.ok) {
          console.log("Method GET Success");
          return response.json();
        } else {
          throw new Error(`Error ${response.status}: Method GET Error`);
        }
      })
      .then((json) => this.mapArray(json))
      .catch((error) => console.error(error));
  },

  get notCompletedTasks() {
    return fetch(this.url + "?completed=false")
      .then((response) => {
        if (response.ok) {
          console.log("Method GET Success");
          return response.json();
        } else {
          throw new Error(`Error ${response.status}: Method GET Error`);
        }
      })
      .then((json) => this.mapArray(json))
      .catch((error) => console.error(error));
  },

  add(task) {
    return fetch(this.url, {
      method: "POST",
      body: JSON.stringify({
        title: task.text,
        completed: task.isDone,
        userId: 1,
      }),
      headers: {
        "Content-type": "application/json; charset=UTF-8",
      },
    })
      .then((response) => {
        if (response.ok) {
          console.log("Method POST Success");
          return response.json();
        } else {
          throw new Error(`Error ${response.status}: Method POST Error`);
        }
      })
      .catch((error) => console.error(error));
  },

  update(task) {
    if (task.id > 200) {
      console.log("Local update only: Task ID > 200 not found on server.");
      return Promise.resolve(task);
    }

    return fetch(this.url + "/" + task.id, {
      method: "PUT",
      body: JSON.stringify({
        id: task.id,
        title: task.text,
        completed: task.isDone,
        userId: 1,
      }),
      headers: {
        "Content-type": "application/json; charset=UTF-8",
      },
    })
      .then((response) => {
        if (response.ok) {
          console.log("Method PUT Success");
          return response.json();
        } else {
          throw new Error(`Error ${response.status}: Method PUT Error`);
        }
      })
      .catch((error) => console.error(error));
  },

  mapArray(array) {
    return array.map((element) => {
      return {
        id: element.id,
        text: element.title,
        isDone: element.completed,
      };
    });
  },
};

class TasksListView {
  element;

  constructor(element) {
    this.element = element;
  }

  clear() {
    this.element.innerHTML = "";
  }

  drawList(tasksElements) {
    this.clear();
    tasksElements.forEach((taskElement) => {
      taskElement.createIn(this.element);
    });
  }

  drawAll() {
    dataService.allTasks
      .then((tasks) => {
        if (!tasks || tasks.length == 0) return;
        
        const taskElements = tasks.map(task => new TaskView(task));
        this.drawList(taskElements);
      })
      .catch((error) => console.error(error));
  }

  drawNotCompleted() {
    dataService.notCompletedTasks
      .then((tasks) => {
        if (!tasks || tasks.length == 0) return;

        const taskElements = tasks.map(task => new TaskView(task));
        this.drawList(taskElements);
      })
      .catch((error) => console.error(error));
  }
}

class TaskView {
  constructor(task) {
    this.task = task;
    this.div = null;
  }

  createIn(element) {
    this.div = document.createElement("div");
    this.div.classList.add("task");

    const input = document.createElement("input");
    input.addEventListener("click", this.changeState.bind(this));
    input.type = "checkbox";
    input.checked = this.task.isDone;

    const p = document.createElement("p");
    p.innerText = this.task.text;

    this.div.append(input);
    this.div.append(p);

    if (this.task.isDone) {
      this.div.classList.add("completed");
    }
    
    if (element.firstChild) {
        element.insertBefore(this.div, element.firstChild);
    } else {
        element.append(this.div);
    }
  }

  changeState() {
    this.task.isDone = !this.task.isDone;
    dataService.update(this.task);
    this.div.classList.toggle("completed");
  }
}

const taskNameInput = document.querySelector("#task-name-input");
const addTaskButton = document.querySelector("#add-task-btn");
const startMessage = document.querySelector("#start-message");
const showAllButton = document.querySelector("#show-all-btn");
const showNotCompletedButton = document.querySelector("#show-not-completed-btn");
const taskList = document.querySelector(".task-list");

const tasksListView = new TasksListView(taskList);

addTaskButton.addEventListener("click", addTaskHandler);
showAllButton.addEventListener("click", showAllHandler);
showNotCompletedButton.addEventListener("click", showNotCompletedHandler);

window.addEventListener("load", function () {
  tasksListView.drawAll();
});

taskNameInput.addEventListener("keydown", function (e) {
  if (e.code == "Enter") addTaskHandler();
});

function addTaskHandler() {
  if (taskNameInput.value) {
    if (!startMessage.hidden) startMessage.hidden = true;

    const newTask = new Task(taskNameInput.value);
    
    dataService
      .add(newTask)
      .then((jsonTask) => {
        const taskModel = {
            id: jsonTask.id, 
            text: newTask.text, 
            isDone: newTask.isDone 
        };
        const view = new TaskView(taskModel);
        view.createIn(taskList);
      })
      .catch((error) => console.error(error));
      
    taskNameInput.value = "";
  } else {
    alert("Enter task name");
  }
}

function showAllHandler() {
  tasksListView.drawAll();
}

function showNotCompletedHandler() {
  tasksListView.drawNotCompleted();
}