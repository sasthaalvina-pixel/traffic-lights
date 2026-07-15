//Get variable
const redLight = document.getElementById("red")
const yellowLight = document.getElementById("yellow")
const greenLight = document.getElementById("green")
const switchBtn = document.getElementById("switchBtn")

//initial value
redLight.style.background = "red";
let current = "red";

//reset lights
function resetLight() {
    redLight.style.background = "#444";
    yellowLight.style.background = "#444";
    greenLight.style.background = "#444";
}

//switch light
function switchLight () {
    switchBtn.disabled = true;
    resetLight();
    yellowLight.style.background = "yellow";

    console.log(current)
    setTimeout(() => {
        resetLight();
        if (current == "red") {
        current = "green";
        greenLight.style.background = "green";
        } else if (current == "green") {
        current = "red";
        redLight.style.background = "red";
        }
    }, 1000); 

    switchBtn.disabled = false;
}

switchBtn.addEventListener("click", switchLight)
