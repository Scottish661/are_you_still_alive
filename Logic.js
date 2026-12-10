const h = document.querySelector("#h");
const button = document.querySelector("#button");
const RPS = ["Rock","Paper","Scissors"];
const score = JSON.parse(localStorage.getItem("score"))|| {
Wins: 0,
Ties: 0,
Loses: 0
};
const rules = {
Rock: "Scissors",
Paper: "Rock",
Scissors: "Paper"
}
const play = (choice) => {
const cm = RPS[Math.floor(Math.random() * RPS.length)];
if (rules[choice] === cm){
score.Wins++
}
else if (cm === choice){
score.Ties++
    }
    else{
        score.Loses++
}
JSON.stringify(score)
localStorage.setItem("score","score")
}
for(let i=0; i < RPS.length; i++){
button.body.innerHTML = `
<button onclick="play(choice)"> ${i} </button>
`
}