"use strict";

const get = (id) => document.getElementById(id);

let strResult = "",
  oper = "",
  a,
  b,
  m = 0,
  mFlag = false,
  onCalculate = false,
  strShowResult,
  strShowM = "";

const keys = get("keys");

keys.addEventListener("click", (e) => {
  if (e.target.tagName === "UL" || e.target.tagName === "LI") {
    return;
  } else if (eventFilter(e.target)) {
    e.preventDefault();
  }
});

const showDisplay = (result) => {
  get("show-display").value = result;
};

const add = (a, b) => {
  return a + b;
};
const multiply = (a, b) => {
  return a * b;
};
const divide = (a, b) => {
  if (b == 0) {
    return "Error.";
  } else return a / b;
};
const minus = (a, b) => {
  return a - b;
};

const validate = (p, v) => p.test(v);

const operRenewal = (operArg) => {
  oper = operArg;
  a = Number(strShowResult);
  strResult = "";
  get("equal").disabled = false;
};

const operRenewalEqual = () => {
  b = Number(strShowResult);
  strResult = oper(a, b);
  strShowResult = strResult;
  showDisplay(strShowResult);
  b = "";
  oper = "";
  get("equal").disabled = true;
};

const eventFilter = (el) => {
  if (el.value === "C" && !onCalculate) {
    strShowResult = "0";
    showDisplay(strShowResult);
    onCalculate = true;
  } else if (el.value === "C") {
    a = "";
    b = "";
    if (strShowM === "mr") {
      strShowM = "m";
      get("show-second-display").value = strShowM;
    }
    strResult = "";
    strShowResult = "0";
    showDisplay(strShowResult);
    return;
  }

  if (onCalculate) {
    if (strShowResult === "Error.") {
      strResult = "";
      return;
    }

    if (validate(/[^mrc]/, el.value) && strShowM === "mr") {
      strShowM = "m";

      get("show-second-display").value = strShowM;
    }

    if (el.value === "." && strResult.length === 0) {
      strResult += "0";
      strResult += el.value;
      strShowResult = strResult;
      showDisplay(strShowResult);
      return;
    } else if (el.value === "." && validate(/[.]/, strResult)) {
      return;
    } else if (el.value === "0" && strResult.length === 0) {
      strShowResult = "0";
      showDisplay(strShowResult);
      return;
    } else if (el.value === "0" && validate(/^\d+\.\d+[^0]$/, strResult)) {
      return;
    } else if (validate(/[0-9.]/, el.value)) {
      strResult += el.value;
      strShowResult = strResult;
      showDisplay(strShowResult);
    } else if (el.value === "/") {
      operRenewal(divide);
    } else if (el.value === "*") {
      operRenewal(multiply);
    } else if (el.value === "-") {
      operRenewal(minus);
    } else if (el.value === "+") {
      operRenewal(add);
    } else if (el.value === "=") {
      operRenewalEqual();
      strResult = "";
    } else if (el.value === "m+") {
      strShowM = "m";
      get("show-second-display").value = strShowM;
      if (oper !== "") {
        operRenewalEqual();
      }
      m = add(m, Number(strShowResult));
      strResult = "";
      mFlag = true;
    } else if (el.value === "m-") {
      strShowM = "m";
      get("show-second-display").value = strShowM;
      if (oper !== "") {
        operRenewalEqual();
      }
      m = minus(m, Number(strShowResult));
      strResult = "";
      mFlag = true;
    } else if (el.value === "mrc" && strShowM === "m") {
      strShowM = "mr";
      get("show-second-display").value = strShowM;
      showDisplay(m);
      mFlag = false;
      strResult = "";
      oper = "";
    } else if (el.value === "mrc" && !mFlag) {
      strShowM = "";
      get("show-second-display").value = strShowM;
      m = 0;
      a = "";
      b = "";
      oper = "";
      strResult = "";
      strShowResult = "0";
      showDisplay(strShowResult);
    }
  }
};
