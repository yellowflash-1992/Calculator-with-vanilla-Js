var n1 = document.getElementById("Finput");
var n2 = document.getElementById("Sinput");
var resultInput = document.getElementById("R");
var equal = document.getElementById("equals");


let result = 0;


document.getElementById("add").addEventListener('click', performAddition);
document.getElementById("subtract").addEventListener('click', performSubtraction);
document.getElementById("divide").addEventListener('click', performDivide);
document.getElementById("multiply").addEventListener('click', performMultiply);
equal.addEventListener('click', displayResult);

function performAddition() {
    result = parseInt(n1.value) + parseInt(n2.value);
}

function performSubtraction() {
    result = parseInt(n1.value) - parseInt(n2.value);
}

function performDivide() {
    result = parseInt(n1.value) / parseInt(n2.value);
}

function performMultiply() {
    result = parseInt(n1.value) * parseInt(n2.value);
}

function displayResult() {
    resultInput.value = result;
}