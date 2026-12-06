const h = document.querySelector("#h");
const button = document.querySelector("button");
const input = document.querySelector("input");
const timmer = document.querySelector("timmer");
button.style.touchAction = "manipulation";
let points = 0;
let time = 60;
let numbers = Array.from({length:9}, (_,i)=> i +1);
let operators = ["+","-","*","/"];
function movetime(){
    setTimeout(movetime,1000)
    time--
    }
function question(){
let num1 = numbers[Math.floor(Math.random() * numbers.length)];
let operator = operators[Math.floor(Math.random() * operators.length)];
let num2 = numbers[Math.floor(Math.random() * numbers.length)];
let sum; 
if(operator === "/"){
sum = num1 / num2
    }
else if(operator ==="+"){
sum = num1 + num2    
    }
else if(operator ==="*"){
sum = num1 * num2    
    }
else if(operator ==="-"){
sum = num1 - num2    
    }
h.textContent = `${sum}`
    }
    movetime()
    question()
function submit(){
let answer = input.value;
if(answer && time > 0){
    points++
    h.textContent = `correct ${points}`
    }
else{
    points--
       h.textContent = `wrong or out of time ${points}`
    }
    question()
};  