const h = document.queryselector(#h);
const input = document.queryselector(#input);
let time = 60;
let numbers = [];
for(let i = 1; i <= 200; i++){
numbers.push(i)
}
function submit(){
let rightAnswer = Math.floor(Math.random * numbers.length);
if(input.value === rightAnswer){
h.textContent = "correct"
    }
else{
    h.textContent = "WRONG!"
    }
}