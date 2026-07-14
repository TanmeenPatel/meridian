// Define constants from UI elements
const userTime = document.getElementById("time");
const fromRegions = document.getElementById("fromRegions");
const toRegions = document.getElementById("toRegions");
const result = document.getElementById("result");
const swapButton = document.getElementById("swapRegions");

// Switches to result mode, showing the converted time
function showResults(convertedTime) {
    document.getElementById("getTime").classList.add("hidden");
    result.classList.remove("hidden");
    result.innerText += convertedTime;
}

// Used to switch back to the input mode
function resetToInputMode() {
    document.getElementById("getTime").classList.remove("hidden");
    result.classList.add("hidden");
    result.innerHTML = "";
}

// Swap values of the regions fields
function swapRegions() {
    let temp = fromRegions.value;
    fromRegions.value = toRegions.value;
    toRegions.value = temp;
    resetToInputMode();
}

// Add event listeners to time input, the from and to dropdowns
userTime.addEventListener("input", resetToInputMode);
fromRegions.addEventListener("change", resetToInputMode);
toRegions.addEventListener("change", resetToInputMode);
swapButton.addEventListener("click", swapRegions)

// Set the time input to current time
function setCurrentTime() {
    userTime.value = new Date().toLocaleTimeString('en-GB', {
        hour: '2-digit',
        minute: '2-digit'
    });
}

document.addEventListener("DOMContentLoaded", async () => {
    setCurrentTime();
    try {
        const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
        chrome.runtime.sendMessage(
            { type: "getSelection", tabId: tab.id },
            (response) => {
                const selection = response?.selection?.trim() || "";
                const ampmMatch = selection.match(/\b\d{1,2}:[012345]{1}\d(?:\s?[APMapm]{2})\b/)
                if (ampmMatch) {
                    console.log("ampmMatch");
                    const parsed = parseFullTimeTo24Hour(ampmMatch[0]);
                    if (parsed) {
                        userTime.value = parsed;
                        return;
                    }
                } 

                const plainMatch = selection.match(/\b[012]*\d:[012345]{1}\d\b/);
                if (plainMatch) {
                    console.log("plainMatch");
                    const parsed = parseTimeTo24Hour(plainMatch[0]);
                    if (parsed) {
                        userTime.value = parsed;
                        return;
                    }
                }

                setCurrentTime();
            }
        );
    }
    catch (e) {
    }
});

function parseFullTimeTo24Hour(t) {
    const match = t.trim().match(/(\d{1,2}:\d{2})\s*([APMapm]{2})/);
    console.log(match);

    let hour = parseInt(match[1].split(":")[0]);
    const minute = parseInt(match[1].split(":")[1]);
    const ampm = match[2].toLowerCase();
    console.log(hour, minute, ampm);
    
    if (ampm === "am" && hour === 12) hour = 0;
    else if (ampm === "pm" && hour !== 12) hour += 12;
    
    return `${hour.toString().padStart(2, "0")}:${minute.toString().padStart(2, "0")}`;
}

function parseTimeTo24Hour(t) {
    const d = new Date(`2000-01-01T${t}`);
    if (isNaN(d.getTime())) return null;
    return d.toTimeString().slice(0, 5);
}

// Load all the available timezones
fetch("https://timeapi.io/api/v1/timezone/availabletimezones")
    .then(res => res.json())
    .then(data => {
        // Parse and format timezones, putting city name first
        const formattedZones = data.map(tz => {
            const parts = tz.split('/');
            const city = parts[parts.length - 1].replace(/_/g, ' ');
            const region = parts.slice(0, -1).join('/');
            return {
                value: tz,
                label: region ? `${city} (${region})` : city,
                city: city.toLowerCase()
            };
        });

        // Sort alphabetically by the city name
        formattedZones.sort((a, b) => a.city.localeCompare(b.city));

        const fragment = document.createDocumentFragment();
        formattedZones.forEach(tzObj => {
            const option = document.createElement("option");
            option.value = tzObj.value;
            option.textContent = tzObj.label;
            fragment.appendChild(option);
        });
        fromRegions.appendChild(fragment.cloneNode(true));
        toRegions.appendChild(fragment);
    })
    .catch(err => console.log("Failed to load timezones:", err));

// Returns the time given a region
async function getTime(region) {
    const response = await fetch(`https://timeapi.io/api/v1/timezone/zone?timeZone=${region}`);
    const data = await response.json();
    return data.local_time;
}

// Parse time into constant number
function parseTime(time) {
    const match = time.match(/[+-]\d{2}:\d{2}$/);
    if (!match) return 0;
    const offsetString = match[0];
    const sign = offsetString[0] === "+" ? 1 : -1;
    const hour = parseInt(offsetString.split(":")[0].slice(1));
    const minutes = parseInt(offsetString.split(":")[1]);
    return sign * (hour * 60 + minutes);
}

// Convert number-time into human readable number
function timifyNumber(num) {
    const totalMinutes = ((num % 1440) + 1440) % 1440;
    if (Math.floor(totalMinutes/60) == 12) {
        return `12:${(totalMinutes % 60).toString().padStart(2,"0")} PM`;
    } else if ((totalMinutes/60) > 12) {
        return `${(Math.floor(totalMinutes/60)-12).toString().padStart(2,"0")}:${(totalMinutes % 60).toString().padStart(2,"0")} PM`;
    }
    return `${Math.floor(totalMinutes/60).toString().padStart(2,"0")}:${(totalMinutes % 60).toString().padStart(2,"0")} AM`;
}

// Function to convert time from fromZone to toZone
async function convertTime(fromZone, toZone) {
    const [fromTime, toTime] = await Promise.all([getTime(fromZone), getTime(toZone)]);
    const diff = parseTime(toTime) - parseTime(fromTime);
    const inputTime = parseTime("+" + userTime.value);
    console.log(inputTime);
    console.log(fromTime, toTime, diff);
    return timifyNumber(inputTime+diff);
}

document.getElementById("timeForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    const convertedTime = await convertTime(fromRegions.value, toRegions.value);
    console.log(convertedTime);
    showResults(convertedTime);
});

