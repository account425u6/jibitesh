//note: the simulation speed is tied to the games fps

let attacks = "Delete the insta account, Jibitesh, 0% AI is suspicious, Boys whats going on, Is that AI?".split(",")
const plr = document.querySelector(".plr")
const fps = 30 //the max fps
let grav = 1
let flipped = false
let yv = 0
let yp = 1

//funcs
function flip(k) {
    if (k === "w".toLowerCase() || k === " " || k === "ArrowUp" || k === "Enter" || "CapsLock") {
        flipped = !flipped
        yv = 0
    }
}

//key events
document.addEventListener('keydown', (key) => {
    flip(key.key)
})

setInterval(function(){

    //barriers
    if (yp>=325) {
        yp=325
        yv = 1
    }
    if (yp<=20) {
        yp=20
        yv = 1
    }
    if (flipped === false) {
        yp = yp + yv
    }
    if (flipped === true) {
        yp = yp - yv
    }
    
    yv = yv + grav
    plr.style="background-color: lime; border: solid; width: 10px; height: 10px;"
    plr.style.transform = "translate(50px, "+ yp +"px)"


}, 1000/fps)