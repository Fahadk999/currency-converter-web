const countryList = ["United States", "Pakistan", "United Kingdom", "Saudia Arabia"];
const imgList = [
    "https://www.worldometers.info/images/flags/w120/usa.webp",
    "https://www.worldometers.info/images/flags/w120/pk.webp",
    "https://www.worldometers.info/images/flags/w120/gb.webp",
    "https://www.worldometers.info/images/flags/w120/sa.webp"
];
const countryVal = ["USD", "PKR", "GBP", "SAR"];

let rates;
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
    for (let i = 0; i < allOptions.length; i++) {
        opt = allOptions[i];
        opt.addEventListener("click", () => {
            const parentElem = opt.parentElement;
            const img = document.createElement("img");

            img.src = imgList[i];
            img.alt = "Country List";
            img.style.width = "40px";
            img.style.marginLeft = "5px";
            img.style.border = "3px solid #34b1eb";
            img.style.borderRadius = "5px";
            parentElem.append(img);
        });
    }
}

function AddList (parentElem) {
    for (let i = 0; i < countryList.length; i++) {
        // const img = document.createElement("img");
        const option = document.createElement("option");

        // img.src = imgList[i];
        // img.alt = "Country List";
        // img.style.width = "30px";
        option.textContent = countryList[i];
        option.value = countryVal[i];
        // option.append(img);
        parentElem.append(option);
    }
}

function Convert (base1, base2, val, target) {
    let rate = rates[base1.value][base2.value];
    target.innerText = (rate*val).toFixed(2);
}

document.addEventListener("DOMContentLoaded", initPage)
