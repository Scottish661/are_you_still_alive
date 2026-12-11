const play = choice => {
const cm = RPS[Math.floor(Math.random() * RPS.length)];
score[rules[choice] === cm? "Wins":cm === choice? "Ties":"Loses"]++
localStorage.setItem("score",JSON.stringify(score))}
RPS.forEach(i => button.innerHTML +=`<button onclick="play('${i}')">${i}</button>`);