"use strict";

const element = document.querySelector("#element");
const container = document.querySelector("#container");

let currentLeft = parseInt(getComputedStyle(element).left) || 0;
const elementWidth = parseInt(getComputedStyle(element).width);
const containerWidth = parseInt(getComputedStyle(container).width);

let direction = "right",
  interval,
  speed;

function moveLeft() {
  currentLeft -= 3;
  element.style.left = currentLeft + "px";
}

function moveRight() {
  currentLeft += 3;
  element.style.left = currentLeft + "px";
}

function move() {
  if (currentLeft >= containerWidth - elementWidth) direction = "left";
  if (currentLeft <= 0) direction = "right";

  if (direction == "right") moveRight();
  else moveLeft();
}

document.body.addEventListener("click", function (e) {
  if (e.target.id == "startBtn") {
    if (!interval) {
      speed = 40;
      interval = setInterval(move, speed);
    }
  } else if (e.target.id == "stopBtn") {
    clearInterval(interval);
    interval = null;
  } else if (e.target.id == "increaseBtn") {
    if (interval) {
      speed /= 2;
      clearInterval(interval);
      interval = setInterval(move, speed);
    }
  } else if (e.target.id == "decreaseBtn") {
    if (interval) {
      speed *= 2;
      clearInterval(interval);
      interval = setInterval(move, speed);
    }
  }
});
