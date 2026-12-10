let rates = null;

async function LoadJSON () {
    const response = await fetch("rates.json");
    if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
    }
    rates = await response.json();
    initPage();
}

function initPage () {
    // elements
    const convFrom = document.querySelector("#country-from");
    const convTo = document.querySelector("#country-to");
    const result = document.querySelector(".answer");
    const input = document.querySelector(".enter-amount");
    const fromSymbol = document.querySelector(".input-symbol");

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

            img.src = rates[select.value]["flag"];
            img.alt = "Country Flag";
        });
    });
    convFrom.addEventListener("change", () => {
        // here
        fromSymbol.innerText = rates[convFrom.value]["symbol"];
    });
}

function AddList (parentElem) {
    const keys = Object.keys(rates);
    for (const code of keys) {

        const option = document.createElement("option");

        option.textContent = rates[code]["name"];
        option.value = code;
        parentElem.append(option);
    }
}

function Convert (base1, base2, val, target) {
    const rate = rates[base1.value]["rates"][base2.value];
    const symbol = rates[base2.value]["symbol"];
    target.innerText = `${symbol} ${(rate*val).toFixed(2)}`;
}

document.addEventListener("DOMContentLoaded", LoadJSON);

