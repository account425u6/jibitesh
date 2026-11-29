
//        ww.innerText =`Resize window. Height needs to be 495-505. Width needs to be 1160-1165. Width: ${window.innerWidth}. Height: ${window.innerHeight}.`
document.addEventListener('keydown', (event) => {
    if (event.key === "j" || event.key === "J") {
        alert(`Target width 1163, target height 500. Current width: ${window.innerWidth}. Current height ${window.innerHeight}. The further away from the taret, the more bugs.`)
    }
})