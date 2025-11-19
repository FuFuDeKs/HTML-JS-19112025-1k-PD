const weightInput = document.getElementById("weight-input");
const heightInput = document.getElementById("height-input");
const calcButton = document.getElementById("calc-button");
const outputContainer = document.getElementById("output");



calcButton.addEventListener('click', handleClick);

function handleClick(){

    let BMI = weightInput.value / HeightMeter^2




    outputContainer.innerHTML = BMI;
};