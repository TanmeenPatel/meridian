const userTime = document.getElementById("time");
const fromRegions = document.getElementById("fromRegions");
const toRegions = document.getElementById("toRegions");
const result = document.getElementById("result");

// --- Autofill time input if user selected a time-like text ---
document.addEventListener("DOMContentLoaded", async () => {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    chrome.runtime.sendMessage(
        { type: "getSelection", tabId: tab.id },
        (response) => {
            const selection = response.selection || "";
            console.log("Selected text:", selection);

            let match = selection.match(/\b\d{1,2}:\d{2}(?:\s?[APMapm]{2})?\b/);
            if (match) {
                const parsed = parseTimeTo24Hour(match[0].trim());
                if (parsed) {
                    userTime.value = parsed;
                    console.log(parsed);
                }
            }
            if (selection.match(/\b\d{1,2}:[012345]{1}\d(?:\s?[APMapm]{2})\b/)) {
                match = selection.match(/\b\d{1,2}:[012345]{1}\d(?:\s?[APMapm]{2})\b/);
                const parsed = parseFullTimeTo24Hour(match[0].trim());
                if (parsed) {
                    userTime.value = parsed;
                    console.log(parsed);
                }
            } else if (selection.match(/\b[012]*\d:[012345]{1}\d\b/)) {
                match = selection.match(/\b[012]*\d:[012345]{1}\d\b/);
                const parsed = parseTimeTo24Hour(match[0].trim());
                if (parsed) {
                    userTime.value = parsed;
                    console.log(parsed);
                }
            }
        }
    );
});

function parseFullTimeTo24Hour(t) {
    console.log(t);
    const parts = t.trim().split(/\s+/);
    console.log(parts);
    
    if (parts.length < 2) {
        const match = t.match(/(\d{1,2}:\d{2})\s*([APMapm]{2})/);
        if (match) {
            parts[0] = match[1]; 
            parts[1] = match[2]; 
        } else {
            console.log("Could not parse AM/PM from:", t);
            return null;
        }
    }
    
    const time = parts[0];
    let hour = parseInt(time.split(":")[0]);
    const minute = parseInt(time.split(":")[1]);
    const ampm = parts[1];
    console.log(hour, minute, ampm);
    
    if (ampm.toLowerCase().includes('am')) {
        if (hour === 12) hour = 0;
    } else if (ampm.toLowerCase().includes('pm')) {
        if (hour !== 12) hour += 12;
    }
    
    console.log(hour, minute);
    return `${hour.toString().padStart(2, "0")}:${minute.toString().padStart(2, "0")}`;
}

// Converts "2:30 PM" to "14:30"
function parseTimeTo24Hour(t) {
    const d = new Date(`2000-01-01T${t}`);
    if (isNaN(d.getTime())) return null;
    return d.toTimeString().slice(0, 5);
}

async function getTime(region) {
    try {
        const response = await fetch(`https://timeapi.io/api/v1/timezone/zone?timeZone=${region}`);
        const data = await response.json();
        console.log(data);
        return data.local_time;
    } catch (error) {
        console.error('Error fetching time:', error);
        return 'Error loading time';
    }
}

fetch(`https://timeapi.io/api/v1/timezone/availabletimezones`)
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
