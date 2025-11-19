const weightInput = document.getElementById("weight-input");
const heightInput = document.getElementById("height-input");
const calcButton = document.getElementById("calc-button");
const outputContainer = document.getElementById("output");
const historyList = document.getElementById("history");


calcButton.addEventListener('click', handleClick);

function handleClick() {
    let height = heightInput.value / 100;
    let squaredHeight = height * height;
    let BMI = weightInput.value / squaredHeight; //darbojas pareizi tikai tā

    if (BMI < 18.5) {
        BMI = BMI + " (nepietiekama ķermeņa masa)";
        outputContainer.innerHTML = `Jusu ĶMI ir ${BMI}`;
    };

    if (BMI > 18.5, BMI < 24.99) {
        BMI = BMI + " (Normāla ķermeņa masa)";
        outputContainer.innerHTML = `Jusu ĶMI ir ${BMI}`;
    };

    if (BMI > 25, BMI < 29.99) {
        BMI = BMI + " (Lieka ķermeņa masa)";
        outputContainer.innerHTML = `Jusu ĶMI ir ${BMI}`;
    };

    if (BMI > 30) {
        BMI = BMI + " (Aptaukošanas)";
        outputContainer.innerHTML = `Jusu ĶMI ir ${BMI}`;

    }

    const historyListItem = document.createElement('li');
    historyListItem.innerHTML = `Jusu ĶMI ir: ${BMI}. Masa(kg): ${weightInput.value}, Augstums(cm): ${heightInput.value}`;
    historyList.appendChild(historyListItem);
};
