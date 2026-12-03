const CS = 512;
const canvas = document.getElementById("canvas");
let pen = canvas.getContext("2d");
canvas.width = CS;
canvas.height = CS;
class Player{
constructor(x,y,vy,color,size){
Object.assign(this, {
x,y,vy,color,size
});
    }
    draw(){
    pen.fillStyle = this.color
    pen.fillRect(this.x,this.y,this.size,this.size)
        }
    gravity(){
        this.vy++
        this.y += this.vy
        }
}
const players = [
    new Player(10,10,10,"red",10)
    
    ]
function loop(){
pen.clearRect(0,0,CS,CS)
players.forEach(Player => {
Player.draw()
Player.gravity()
    });
requestAnimationFrame(loop)
};
loop();