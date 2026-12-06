const h = document.querySelector("#h");
const button = document.querySelector("button");
const input = document.querySelector("input");
const timmer = document.querySelector("#timmer");
const feedback = document.querySelector("#feedback")
let points = 0;
let time = 60;
let answer;
let numbers = Array.from({length:90}, (_,i)=> i +1);
let operators = ["+","-","*"];
let num1, num2, operator;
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
 num1 = numbers[Math.floor(Math.random() * numbers.length)];
 operator = operators[Math.floor(Math.random() * operators.length)];
 num2 = numbers[Math.floor(Math.random() * numbers.length)];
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
  feedback.textContent += `correct ${points}\n`
    }
else{
    points--
feedback.textContent += 
```wrong sum: ${num1} ${operator} ${num2}\
ncorrect answer: ${answer} | score: ${points}\n```;
    }
    question()
    input.value = "";
};  
    movetime()
    question()