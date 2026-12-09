const countryList = ["United States", "Pakistan", "United Kingdom", "Saudia Arabia"];
const countryVal = ["USD", "PKR", "GBP", "SAR"];

let rates;
fetch("rates.json")
    .then(response => response.json())
    .then(data => {
        rates = data;
    }
);

document.addEventListener("DOMContentLoaded", initPage())
function initPage () {
    // elements
    const convFrom = document.querySelector("#country-from");
    const convTo = document.querySelector("#country-to");
    const result = document.querySelector(".answer");
    const input = document.querySelector(".enter-amount");

    //buttons
    const convertBtn = document.querySelector(".convert");

    AddList(convFrom);
    AddList(convTo);
    convertBtn.addEventListener("click", () => {
        Convert(convFrom, convTo, input.value, result);
    });
}

function AddList (parentElem) {
    for (let i = 0; i < countryList.length; i++) {
        const option = document.createElement("option");
        option.textContent = countryList[i];
        option.value = countryVal[i];
        parentElem.append(option);
    }
}

function Convert (base1, base2, val, target) {
    let rate = rates[base1.value][base2.value];
    target.innerText = (rate*val).toFixed(2);
}

