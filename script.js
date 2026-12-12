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
    const popup = document.querySelector(".popup");

    //buttons
    const convertBtn = document.querySelector(".convert");
    const popupClose = document.querySelector(".popup-close");

    AddList(convFrom);
    AddList(convTo);
    const allOptions = document.querySelectorAll("option");

    convertBtn.addEventListener("click", () => {
        Convert(convFrom, convTo, input.value, result, popup, popupClose);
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
    
    popupClose.addEventListener("click", () => {
        closePopUp(popup, popupClose);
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

function Convert (base1, base2, val, target, popup, popupClose) {
    const val1 = base1.value;
    const val2 = base2.value;
    if (val1 && val2) {
        const rate = rates[val1]["rates"][val2];
        const symbol = rates[val2]["symbol"];
        target.innerText = `${symbol} ${(rate*val).toFixed(2)}`;
    }
    // Popup visible
    else {
        popup.classList.add("visible");
        popupClose.classList.add("visible");
    }
}

function closePopUp (popup, popupClose) {
    popup.classList.remove("visible");
    popupClose.classList.remove("visible");
}


document.addEventListener("DOMContentLoaded", LoadJSON);

