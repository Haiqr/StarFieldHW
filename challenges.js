let canvas = document.getElementById("myCanvas");
let pencil = canvas.getContext("2d"); // This gives you the drawing context, like a pencil

import { Star } from "./star.js";

let stars = [];

let howManyStars = 100;
//adding 100 stars
for(let i = 0; i < howManyStars; i++) {
    stars.push(new Star(canvas, pencil));
}

console.log(stars.length);


function drawSpace(){
    pencil.fillStyle = "black";
    pencil.fillRect(0, 0, canvas.width, canvas.height);
}
function clearSreen() {
    pencil.clearRect(0, 0, canvas.width, canvas.height);
}


function gameLoop() {
    

    drawSpace();

    //draw background
    //draw stars
    //move stars
    for(let i = 0; i < stars.length; i++) {
        stars[i].move();
        stars[i].draw();
    }

}
    //recycle stars/restart stars
setInterval(gameLoop, 50);


