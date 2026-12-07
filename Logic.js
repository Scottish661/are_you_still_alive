const h = document.queryselector(#h);
const input = document.queryselector(#input);
const timmer = document.querysellector(#timmer);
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
timemove()
function submit(){
let user = Number(input.value)
let rightAnswer = Math.floor(Math.random * numbers.length);
if(user === rightAnswer){
h.textContent = "correct"
    }
else{
    h.textContent = "WRONG!"
    }
}