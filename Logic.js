const h = document.querySelector("#h");
const input = document.querySelector("#input");
const timmer = document.querySelector("#timmer");
let time = 60;
let numbers = [];
for(let i = 1; i <= 200; i++){
numbers.push(i)
}
function timemove(){
    if(time > 0){
time--;
timmer.textContent = `${time}`
setTimeout(timemove,1000)
    }
    }
let rightAnswer = numbers[Math.floor(Math.random()* numbers.length)];
timemove()
function submit(){
let user = Number(input.value)
if(user === rightAnswer){
h.textContent = "correct"
function infiniteTime(){
time = 60
requestAnimationFrame(infiniteTime)
    }
infiniteTime()
    }
else{
    h.textContent = "WRONG!"
    }
}