const countryList = ["United States", "Pakistan", "United Kingdom", "Saudia Arabia"];
const countryVal = ["US", "PK", "GB", "SA"];
document.addEventListener("DOMContentLoaded", initPage())
function initPage () {
    const convFrom = document.querySelector("#country-from");
    const convTo = document.querySelector("#country-to");
    AddList(convFrom);
    AddList(convTo);
}

function AddList (parentElem) {
    for (let i = 0; i < countryList.length; i++) {
        const option = document.createElement("option");
        option.textContent = countryList[i];
        option.value = countryVal[i];
        parentElem.append(option);
    }
}