let car = document.getElementById('car')

let posLeft = 0
let posTop = 0
let engineSound = new Audio('./car.mp3')

document.addEventListener('keydown', (e) => {

   if ([68, 65, 83, 87].includes(e.keyCode)) {

   if (engineSound.paused) engineSound.play()
}

        

    if (e.keyCode == 68) { 
        posLeft += 25
        car.style.left = posLeft + 'px'
        car.style.transform = 'rotate(-90deg)'
        

    } else if (e.keyCode == 65) { 
        posLeft -= 25
        car.style.left = posLeft + 'px'
        car.style.transform = 'rotate(90deg)'

    } else if (e.keyCode == 83) { 
        posTop += 25
        car.style.top = posTop + 'px'
        car.style.transform = 'rotate(0deg)'

    } else if (e.keyCode == 87) { 
        posTop -= 25
        car.style.top = posTop + 'px'
        car.style.transform = 'rotate(180deg)'
    }

})
