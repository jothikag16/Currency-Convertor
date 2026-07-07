

// store input box in variable
const amount = document.getElementById("amount");
const from = document.getElementById("from");
const to = document.getElementById("to");
const result = document.getElementById("result");
const convertBtn = document.getElementById("convert");
const swapBtn = document.getElementById("swap");

const api = "https://open.er-api.com/v6/latest/";

// when user click convert button,the convercurrency function wll run
convertBtn.addEventListener("click", convertCurrency);

async function convertCurrency(){
// read amount from user
    const amountValue = amount.value;

    // number should be positive 
    if(amountValue <= 0){
        alert("Enter a valid amount");
        return;
    }
// fetch API
    const response = await fetch(api + from.value);
    // API return json data in which JS convert inot object
    const data = await response.json();

// get exchange rate
    const rate = data.rates[to.value];

    // calculate result
    const converted = (amountValue * rate).toFixed(2);

    // display result
    result.innerHTML =
    `${amountValue} ${from.value} = <br><br> ${converted} ${to.value}`;
}

swapBtn.addEventListener("click", ()=>{

    let temp = from.value;
    from.value = to.value;
    to.value = temp;
// recalculate the values
    convertCurrency();

});

window.onload = convertCurrency;