const CS = 512;
const canvas = document.getElementById("canvas");
pen = canvas.getContext("2d");
canvas.width = CS;
canvas.height = CS;
canvas.style.border = "1px solid black"
class player{
constructor(x,y,vy,size,health,color){
Object.assign(this,{
x,y,vy,size,health,alive: true,immortal: true,color
    })};
draw(){
pen.fillStyle = this.color;
pen.fillRect(this.x,this.y,this.size,this.size)};
gravity(){
if(!this.grounded){
    this.vy++
    this.y += this.vy}
if( this.y >= CS - this.size){
this.health--
this.grounded = true
this.vy = 0
this.y = CS - this.size
    }}
death(){
if(!this.immortal && this.health <= 0){
    this.alive = false
    }}};
const players = [
new player(50,50,50,25,1,"red")
]
function loop(){
pen.clearRect(0,0,CS,CS);
players.forEach(p =>{
p.death();
if (p.alive){
p.draw();
p.gravity();
}})
requestAnimationFrame(loop)};
loop();