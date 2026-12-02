const CS = 512;
const canvas = document.getElementById("canvas");
let pen = canvas.getContext("2d");
class Player{
constructor(x,y,vy,color,size){
object.this{
x,y,color,size
}
    }
    draw(){
    pen.fillStyle = this.color
    pen.fillRect(this.x.this.y.this,size,this.size)
        }
    gravity(){
        this.vy++
        this.y += this.vy
        }
     
}