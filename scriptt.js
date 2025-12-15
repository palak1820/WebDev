const inputTag = document.querySelector("#inputTag");
const submitBtn = document.getElementById("submitBtn");
const container = document.getElementById("container");

submitBtn.addEventListener("click", function () {
  let number = inputTag.value;
  //   console.log(" button Pressed ", number);

  for (let i = 1; i <= number; i++) {
    let boxEle = document.createElement("div");

    boxEle.classList.add("shape.value");

    container.appendChild(boxEle);
  }
});