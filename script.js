const countryVal = ["USD", "PKR", "GBP", "SAR"];

let rates = null;

async function LoadJSON () {
    const response = await fetch("rates.json");
    if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
    }
    rates = await response.json();
    initPage();
}

fetch("rates.json")
    .then(response => response.json())
    .then(data => {
        rates = data;
    }
);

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
    const allOptions = document.querySelectorAll("option");

    convertBtn.addEventListener("click", () => {
        Convert(convFrom, convTo, input.value, result);
    });

    [convFrom, convTo].forEach(select => {
        select.addEventListener("change", () => {
            const img = select.nextElementSibling;

            const index = countryVal.indexOf(select.value);
            console.log(rates);
            console.log(select.value);

            img.src = rates[select.value]["flag"];
            img.alt = "Country Flag";
        });
    });










    console.log(rates);
    const keys = Object.keys(rates);
    //for (const k in keys) {
    //    console.log(keys[k]);
    //}
    console.log(rates["USD"]["name"]);
}

function AddList (parentElem) {
    const keys = Object.keys(rates);
    for (const code in keys) {
        console.log(keys[code]);

        const option = document.createElement("option");

        option.textContent = keys[code].name;
        option.value = rates[code];
        console.log("fdfs", option.value);
        parentElem.append(option);
    }
}

function Convert (base1, base2, val, target) {
    //let rate = rates[base1.value]["rates"][base2.value];
    let rate = rates["USD"]["rates"]["PKR"];
    let symbol = rates["USD"]["symbol"];
    target.innerText = symbol + ((rate*val).toFixed(2)).toString();
    console.log(rate);
    console.log(base1.value);
    console.log(base2.value);
}

document.addEventListener("DOMContentLoaded", LoadJSON);

