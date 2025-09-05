// DZ 1

const blockElem = document.getElementById("block");

let x = 0,
    y = 0;


const moveBlockToEnd = () => {
  x += 1
  y += 1
  if (x<400) {
    blockElem.style.left = x + "px"
    blockElem.style.top = y + 'px'
  }
 
  requestAnimationFrame(moveBlockToEnd)
};

moveBlockToEnd();

// DZ 2
const timer = document.querySelector('.timer')
const btnStart = document.querySelector('.start')
const btnStop = document.querySelector('.stop')
const btnRestart = document.querySelector('.restart')
let num 
let interval
let numRes

const countdown = (time) => {
  if (num === undefined) {
      num = time
  }
  numRes = time

  timer.innerHTML = num
 
  clearInterval(interval)
  
  interval = setInterval(() => {
    num = num - 1
    
    timer.innerHTML = num
    
    if (num <= 0) {
      clearInterval(interval)
      interval = null
    }
  }, 100);

};

btnStart.addEventListener('click', () => countdown(90))
btnStop.addEventListener('click', () => {
  clearInterval(interval)
})
btnRestart.addEventListener('click', () => {
  clearInterval(interval)
  num = numRes
  timer.innerHTML = num
})

