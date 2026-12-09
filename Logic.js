const h = document.querySelector("#h");
const input = document.querySelector("#input");
const timmer = document.querySelector("#timmer");
const button = document.querySelector("#button");
let time = 60;
let numbers = [];
let stopTime = false
for(let i = 1; i <= 200; i++){
numbers.push(i)
}
function timemove(){
    if(time > 0 && !stopTime){
time--;
timmer.textContent = `${time}`
setTimeout(timemove,1000)
    }
    else {
    button.disabled = true;
    input.disabled = true;
      h.textContent = `GameOver!!!!! ${time}`
        }
    }
let rightAnswer = numbers[Math.floor(Math.random()* numbers.length)];
timemove()
function submit(){
let user = Number(input.value)
if(user === rightAnswer){
button.disabled = true;
input.disabled = true;
h.textContent = "correct"
time = 60
stopTime = true
timmer.textContent = `${time}`
    }
else{
    h.textContent = `WRONG! ${time}`
    }
}