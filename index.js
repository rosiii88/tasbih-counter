
let saveEL = document.getElementById("save-el")
let countEL = document.getElementById("count-el")
let count = 0


function increment(){
    count += 1 //count = count + 1
    countEL.textContent = count
}

function save(){
    let countStr = count + " - "
    console.log(countStr)
    saveEL.textContent += countStr // saveEL.innerText = saveEL.innerText + countStr
    countEL.textContent = 0
    count = 0
}
