const BASE_URL =
  "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";
const dropdownfrom = document.getElementById("from");
const dropdownto = document.getElementById("to");
let imgfrom = document.querySelector(".selectone-main img");
let imgto = document.querySelector(".selecttwo-main img");
let btn = document.querySelector(".exchange-btn");
let output = document.querySelector(".output");
let icon = document.querySelector(".mini-container i");
let fromcurr;
let tocurr;

function flagsfrom(selectedOpt) {
  let flagselected = selectedOpt.value;
  let contcode = countryList[flagselected];
  console.log("Country code:", contcode, "Country Currency:", flagselected);
  imgsel = `https://flagsapi.com/${contcode}/flat/64.png`;
  imgfrom.src = imgsel;
  fromcurr = flagselected;
}
function flagsto(selectedOpt) {
  let flagselected = selectedOpt.value;
  let contcode = countryList[flagselected];
  console.log(contcode);
  imgsel = `https://flagsapi.com/${contcode}/flat/64.png`;
  imgto.src = imgsel;
  tocurr = flagselected;
}

for (currencycode in countryList) {
  let newoption = document.createElement("option");
  newoption.innerText = currencycode;
  newoption.value = currencycode;
  dropdownfrom.appendChild(newoption);
  // if (currencycode === "INR") {
  //   newoption.selected = "selected";
  // }
}
dropdownfrom.addEventListener("change", (selected) => {
  flagsfrom(selected.target);
});
for (currencycode in countryList) {
  let newoption = document.createElement("option");
  newoption.innerText = currencycode;
  newoption.value = currencycode;
  dropdownto.appendChild(newoption);
  // if (currencycode === "USD") {
  //   newoption.selected = "selected";
  // }
}
dropdownto.addEventListener("change", (selected) => {
  flagsto(selected.target);
});

btn.addEventListener("click", async () => {
  output.style.backgroundColor = "Black";
  let input = document.querySelector(".mini-container input");
  let amount = input.value;
  if (amount === 0 || amount < 1) {
    amount = 1;
    input.value = amount;
  }

  // console.log("from currency: ", fromcurr, "to currency: ", tocurr);
  const URL = `${BASE_URL}/${fromcurr.toLowerCase()}.json`;
  let response = await fetch(URL);
  let data = await response.json();
  tocurr = tocurr.toLowerCase();
  fromcurr = fromcurr.toLowerCase();
  let rate = data[fromcurr][tocurr];
  console.log(rate);
  let fullnfinalamt = rate * amount;
  //let finalrate = rate.toFixed(1);

  console.log(fullnfinalamt);

  output.innerText = `${amount} ${fromcurr.toUpperCase()} = ${fullnfinalamt.toFixed(
    1
  )} ${tocurr.toUpperCase()}`;
});

icon.addEventListener("click", () => {
  console.log(flagsfrom.flagselected);
});
