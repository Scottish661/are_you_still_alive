const CS = 512;
const canvas = document.getElementById("canvas");
let pen = canvas.getContext("2d");
canvas.width = CS;
canvas.height = CS;
canvas.style.border = "1px solid black"
class Player{
constructor(x,y,vy,size,color){
Object.assign(this, {
x,y,vy,size,color,grounded:false
});
    }
    draw(){
    pen.fillStyle = this.color
    pen.fillRect(this.x,this.y,this.size,this.size)
        }
    gravity(){
        if(!this.grounded){
        this.vy++
        this.y += this.vy
        }
        if(this.y >= CS - this.size){
            this.grounded = true
            this.vy = 0
            this.y = CS - this.size
            }
        }
}
const players = [
    new Player(10,10,10,50,"red")
    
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