console.log("namaste");
const selectButton = document.getElementById("regions");
const result = document.getElementById("result");

async function getTime(region) {
    fetch(`https://worldtimeapi.org/api/timezone/${region}`)
        .then(response => response.json())
        .then(data => {
            console.log(data);
            result.innerText = data.datetime;
        })
}

fetch(`https://worldtimeapi.org/api/timezone/`)
    .then(response => response.json())
    .then(data => {
        console.log(data);
        data.forEach(element => {
            let x = "<option value='" + element + "'>" + element + "</option>";
            selectButton.innerHTML += x;
        });
    })
    .catch(error => {
        console.log("ERROR!");
        console.log(error);
    });

const getTimeBtn = document.getElementById("getTime");
getTimeBtn.addEventListener("click", () => {
    let value = selectButton.value;
    getTime(value);
});