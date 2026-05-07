"use strict";

let users = [
  {
    balance: "1250",
    age: 24,
    name: {
      first: "Golden",
      last: "Clements",
    },
    company: "EWAVES",
    email: "golden.clements@ewaves.io",
  },
  {
    balance: "3637",
    age: 23,
    name: {
      first: "Francis",
      last: "Hebert",
    },
    company: "XPLOR",
    email: "francis.hebert@xplor.biz",
  },
  {
    balance: "1106",
    age: 31,
    name: {
      first: "Hale",
      last: "Cross",
    },
    company: "EARTHPURE",
    email: "hale.cross@earthpure.us",
  },
  {
    balance: "2502",
    age: 25,
    name: {
      first: "Delores",
      last: "Sykes",
    },
    company: "ASSITIA",
    email: "delores.sykes@assitia.com",
  },
  {
    balance: "3651",
    age: 21,
    name: {
      first: "Ryan",
      last: "Bolton",
    },
    company: "MOLTONIC",
    email: "ryan.bolton@moltonic.biz",
  },
  {
    balance: "1345",
    age: 21,
    name: {
      first: "Carey",
      last: "Schwartz",
    },
    company: "UXMOX",
    email: "carey.schwartz@uxmox.info",
  },
  {
    balance: "3261",
    age: 30,
    name: {
      first: "Trevino",
      last: "Mullins",
    },
    company: "TERRASYS",
    email: "trevino.mullins@terrasys.org",
  },
  {
    balance: "1659",
    age: 20,
    name: {
      first: "Gilliam",
      last: "Mendez",
    },
    company: "ZENTHALL",
    email: "gilliam.mendez@zenthall.tv",
  },
  {
    balance: "2340",
    age: 32,
    name: {
      first: "Brewer",
      last: "Vargas",
    },
    company: "QIMONK",
    email: "brewer.vargas@qimonk.co.uk",
  },
  {
    balance: "1736",
    age: 24,
    name: {
      first: "Newman",
      last: "Wynn",
    },
    company: "VISALIA",
    email: "newman.wynn@visalia.name",
  },
];

class ListService {
  selectedData;
  data;
  listElement;

  constructor(data, listElement) {
    this.data = data;
    this.listElement = listElement;
  }
  
  render() {
    this.listElement.innerHTML = "";
    for (let index = 0; index < this.data.length; index++) {
      const currentData = this.data[index];

      const li = document.createElement("li");
      li.textContent = currentData.name.first + " " + currentData.name.last;
      currentData.id = index;
      li.dataset.id = index;

      this.listElement.append(li);
    }
  }

  select(id) {
    this.selectedData = this.data.filter((x) => x.id == id)[0];
    this.deselectAll();

    const index = this.data.indexOf(this.selectedData);
    this.listElement.children[index].classList.add("selected");
  }

  deselectAll() {
    for (let i = 0; i < this.listElement.children.length; i++) {
      const child = this.listElement.children[i];
      child.classList.remove("selected");
    }
  }

  saveSelectedItem(selectedUser) {
    const index = this.data.indexOf(this.selectedData);
    if (index != -1) {
      this.data[index] = selectedUser;
      window.localStorage.setItem("users", JSON.stringify(this.data));
    }
    this.render();
    this.select(index);
  }

  deleteSelectedItem() {
    const index = this.data.indexOf(this.selectedData);
    if (index != -1) {
      this.listElement.children[index].remove();
      this.data.splice(index, 1);
      window.localStorage.setItem("users", JSON.stringify(this.data));
    }
  }
}

class UserFormService {
  currentUser;
  form;

  constructor(form) {
    this.form = form;
  }

  fillForm(user) {
    this.currentUser = user;

    this.form.firstName.value = user.name.first;
    this.form.lastName.value = user.name.last;
    this.form.companyName.value = user.company;
    this.form.balance.value = user.balance;
    this.form.email.value = user.email;
    this.form.age.value = user.age;
  }

  saveForm() {
    this.currentUser.name.first = this.form.firstName.value;
    this.currentUser.name.last = this.form.lastName.value;
    this.currentUser.company = this.form.companyName.value;
    this.currentUser.balance = this.form.balance.value;
    this.currentUser.email = this.form.email.value;
    this.currentUser.age = this.form.age.value;

    return this.currentUser;
  }

  resetForm() {
    this.form.reset();
  }
}

const userList = document.querySelector("#userList");
const deleteButton = document.querySelector("#deleteButton");

if (window.localStorage.getItem("users"))
  users = JSON.parse(window.localStorage.getItem("users"));

const listService = new ListService(
  users,
  userList,
);
listService.render();
const formService = new UserFormService(document.forms[0]);

userList.addEventListener("click", function (e) {
  if (e.target.tagName != "LI") return;

  const userNumber = e.target.dataset.id;
  listService.select(userNumber);
  formService.fillForm(listService.selectedData);
});

document.forms[0].addEventListener("submit", function (e) {
  e.preventDefault();
  const selectedUser = formService.saveForm();
  listService.saveSelectedItem(selectedUser);
});

deleteButton.addEventListener("click", function () {
  listService.deleteSelectedItem();
  formService.resetForm();
});
