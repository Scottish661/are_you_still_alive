const h = document.querySelector("#h");
const button = document.querySelector("button");
const input = document.querySelector("input");
const timmer = document.querySelector("#timmer");
button.style.touchAction = "manipulation";
button.style.display = "block";
button.style.marginInline = "auto";
input.style.touchAction = "manipulation";
input.style.display = "block";
input.style.marginInline = "auto";
timmer.style.touchAction = "manipulation";
timmer.style.display = "block";
timmer.style.marginInline = "auto";
h.style.touchAction = "manipulation";
h.style.display = "block";
h.style.marginInline = "auto";
let points = 0;
let time = 60;
let answer;
let numbers = Array.from({length:90}, (_,i)=> i +1);
let operators = ["+","-","*"];
function movetime(){
    timmer.textContent = `${time}`
    if(time <= 0){
    h.textContent = `Game Over Time Over Score ${points}`
    button.disabled = true;
    input.disabled = true;
    return;
    }
    time--
    setTimeout(movetime,1000);
    }
function question(){
let num1 = numbers[Math.floor(Math.random() * numbers.length)];
let operator = operators[Math.floor(Math.random() * operators.length)];
let num2 = numbers[Math.floor(Math.random() * numbers.length)];
if(operator ==="+"){
answer = num1 + num2    
    }
else if(operator ==="*"){
answer = num1 * num2    
    }
else if(operator ==="-"){
answer = num1 - num2    
    }
h.textContent = `${num1} ${operator} ${num2}`
    }
function submit(){
if (time <= 0) return;
let useranswer = Number(input.value);
if(useranswer  === answer && time > 0){
    points++
    h.textContent = `correct ${points}`
    }
else{
    points--
       h.textContent = `wrong ${points}`
    }
    question()
    input.value = "";
};  
    movetime()
    question()