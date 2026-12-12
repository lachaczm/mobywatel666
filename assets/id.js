var params = new URLSearchParams(window.location.search);

var welcome = "Dzień dobry!";
var date = new Date();
if (date.getHours() >= 18){
    welcome = "Dobry wieczór!";
}
document.querySelector(".welcome").innerHTML = welcome;

// Komponent PIN wzorowany na PinInputTextField z oficjalnego design systemu:
// 4 pola 40x48, odstep 12, kropka 6 px w wypełnionym polu.
var pinGrid = document.getElementById("pinGrid");
var pinInput = document.getElementById("pinInput");
var cells = pinGrid.querySelectorAll(".pin_cell");

function renderPin(){
    var length = pinInput.value.length;
    cells.forEach((cell, index) => {
        cell.classList.toggle("filled", index < length);
        cell.classList.toggle("focused", index === length && document.activeElement === pinInput);
    });
}

pinInput.addEventListener("input", () => {
    pinInput.value = pinInput.value.replace(/\D/g, "").slice(0, 4);
    pinGrid.classList.remove("error");
    renderPin();
});

pinInput.addEventListener("focus", renderPin);
pinInput.addEventListener("blur", renderPin);
pinGrid.addEventListener("click", () => pinInput.focus());

document.querySelector(".login").addEventListener('click', () => {
    if (pinInput.value.length !== 4){
        pinGrid.classList.add("error");
        return;
    }
    toHome();
});

function toHome(){
    localStorage.setItem("authorized", "true");
    location.href = 'home.html?' + params;
}
