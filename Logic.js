const h = document.getElementById("h");
let count = 0;
let time = 60
function incress(){
if(time > 0){
count++;
h.textContent = count;
};
};
function timmer(){
time--;
if (time > 0){
setTimeout(timmer,1000)
}
else { h.textContent = `Game Over your Score is ${count}`}
};
timmer()