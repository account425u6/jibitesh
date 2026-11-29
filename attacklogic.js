let beam1 = document.querySelector(".beam1")
let beam2 = document.querySelector(".beam2")
let beam3 = document.querySelector(".beam3")
let txt1 = document.querySelector(".txt1")
let txt2 = document.querySelector(".txt2")
let txt3 = document.querySelector(".txt3")
let saha = document.querySelector(".saha")
let ofs1 = 90
let ofs2 = 90
let ofs3 = 90
let sahaof = 10
let notif = document.querySelector(".notif")
let deathmsgs = "good job!! you died!!!, you died, nice one, jibitesh got u, saha got u, saha got you, jibitesh got you, the jibitesh caught you, jibitesh saha got u,".split(", ")
const beamspeed = 10
beam1.style.width = "100%"
beam1.style.height = "30px"
beam1.style.backgroundColor = "red"
beam1.style.border = "solid"
let = attacking1 = false

beam2.style.width = "100%"
beam2.style.height = "30px"
beam2.style.backgroundColor = "red"
beam2.style.border = "solid"
let = attacking2 = false

beam3.style.width = "100%"
beam3.style.height = "30px"
beam3.style.backgroundColor = "red"
beam3.style.border = "solid"
let = attacking3 = false

let seed = 0

//death logic

setInterval(function(){
    seed1 = Math.random()
    seed2 = Math.random()
    seed3 = Math.random()
    seed4 = Math.random()
    seed5 = Math.random()
    seed6 = Math.random()
    seed7 = Math.random()
    seed8 = Math.random()
    if (attacking1 === true) {
        if (yp > 40 && yp < 80) {
            plr.remove()
            beam1.remove()
            beam2.remove()
            beam3.remove()
            notif.innerText = deathmsgs[Math.round(seed1)+Math.round(seed2)+Math.round(seed3)+Math.round(seed4)+Math.round(seed5)+Math.round(seed6)+Math.round(seed7)+Math.round(seed8)]
        } 
    }
}, 1000/fps)

//the structure is each h1 is in its own beam


//setup
upd()
saha.style="marging-top: ; margin-left: 92%; z-index: 1; border: solid; width: 5%; height: 5%;"

//endsetup

//funcs

function upd() {
    beam1.style.transform = `translate(${ofs1}%, ${5}px)`
    beam2.style.transform = `translate(${ofs2}%, ${50}px)`
    beam3.style.transform = `translate(${ofs3}%, ${100}px)`
}


function attackbeam(num) {
    document.querySelector(`.beam${num}`).style.backgroundColor = "red"
    setTimeout(function(){
        document.querySelector(`.beam${num}`).style.backgroundColor = "lime"
        setTimeout(function(){
            document.querySelector(`.beam${num}`).style.backgroundColor = "red"
            if (num === 1) {
                ofs1 = 10
                attacking1 = true
                setTimeout(function(){
                    ofs1 = 90
                    attacking1 = false
                }, 1000)
            }
            if (num === 2) {
                ofs2 = 10
                attacking2 = 90
                setTimeout(function(){
                    ofs2 = 90
                    attacking2 = false
                }, 1000)
            }
            if (num === 3) {
                ofs3 = 10
                attacking3 = true
                setTimeout(function(){
                    ofs3 = 90
                    attacking3 = false
                }, 1000)
            }
            upd()
            setTimeout(function(){
                upd()
            }, 1200)
        }, 1000)
    }, 500)
}



attackbeam(1)
attackbeam(2)
attackbeam(3)