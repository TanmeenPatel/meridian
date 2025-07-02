const userTime = document.getElementById("time");
const fromRegions = document.getElementById("fromRegions");
const toRegions = document.getElementById("toRegions");
const result = document.getElementById("result");

async function getTime(region) {
    try {
        const response = await fetch(`https://worldtimeapi.org/api/timezone/${region}`);
        const data = await response.json();
        return data.datetime;
    } catch (error) {
        console.error('Error fetching time:', error);
        return 'Error loading time';
    }
}

fetch(`https://worldtimeapi.org/api/timezone/`)
    .then(response => response.json())
    .then(data => {
        data.forEach(element => {
            let x = "<option value='" + element + "'>" + element + "</option>";
            fromRegions.innerHTML += x;
            toRegions.innerHTML += x;
        });
    })
    .catch(error => {
        console.log("ERROR!");
        console.log(error);
    });

function parseTime(time) {
    const match = time.match(/[+-]\d{2}:\d{2}$/);
    if (!match) return 0;
    const offsetString = match[0];
    const sign = offsetString[0] === "+" ? 1 : -1;
    const hour = parseInt(offsetString.split(":")[0].slice(1));
    const minutes = parseInt(offsetString.split(":")[1]);
    return sign * (hour * 60 + minutes);
}

function timifyNumber(num) {
    return `${Math.floor(num/60).toString().padStart(2,"0")}:${(num % 60).toString().padStart(2,"0")}`
}

async function convertTime(fromValue, toValue) {
    let fromTime = await getTime(fromValue);
    let toTime = await getTime(toValue);
    fromTime = parseTime(fromTime);
    toTime = parseTime(toTime);
    diff = toTime - fromTime;
    time = parseTime("+" + userTime.value);
    time = time + diff;
    return timifyNumber(time);
}

const form = document.getElementById("timeForm");
form.addEventListener("submit", async function(event) {
    event.preventDefault();
    let fromValue = fromRegions.value;
    let toValue = toRegions.value; 

    convertedTime = await convertTime(fromValue, toValue);
    
    result.innerHTML = "";
    result.innerHTML += `Time you gave: ${userTime.value}<br>`;
    result.innerHTML += `Converted time: ${convertedTime}<br>`;
});