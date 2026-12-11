const h = document.querySelector("#h");
const button = document.querySelector("#button");
const RPS = ["Rock","Paper","Scissors"];
const score = JSON.parse(localStorage.getItem("score"))|| {Wins: 0,Ties: 0,Loses: 0};
const rules = {Rock: "Scissors",Paper: "Rock",Scissors: "Paper"}
const play = choice => {
const cm = RPS[Math.floor(Math.random() * RPS.length)];
const r = "";
rules[choice] === cm? r = "Wins":cm === choice? r = "Ties": r = "Loses" score.[r]++
localStorage.setItem("score",JSON.stringify(score))}
RPS.forEach(i => button.innerHTML += `<button onclick="play('${i}')">${i}</button>`);