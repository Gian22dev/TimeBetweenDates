const days = document.getElementById("days")
const hours = document.getElementById("hours")
const minutes = document.getElementById("minutes")
let startDate = document.getElementById("startDate")
let endDate = document.getElementById("endDate")

function calcTime(){
    let startDateTime = new Date(startDate.value).getTime()
    let endDateTime = new Date(endDate.value).getTime()
    let timeBetweenDates = endDateTime - startDateTime
    if(isNaN(timeBetweenDates)){
        days.textContent = "Select"
        hours.textContent = "Both"
        minutes.textContent = "Dates"
    } else {
        days.textContent = Math.floor(timeBetweenDates / (1000 * 60 * 60 * 24))
        hours.textContent = Math.floor(timeBetweenDates / (1000 * 60 * 60) % 24)
        minutes.textContent = Math.floor(timeBetweenDates / (1000 * 60) % 60)
    }
}

setInterval(calcTime, 1000)