
function convertCurrency() {

let amount = document.getElementById("amount").value;
let fromCurrency = document.getElementById("from").value;
let toCurrency = document.getElementById("to").value;

let rates = {
    USD: 1,
    INR: 83,
    EUR: 0.92,
    GBP: 0.79
};

if(amount === "" || amount <= 0){
    document.getElementById("result").innerHTML = "Please enter valid amount";
    return;
}

let converted = (amount / rates[fromCurrency]) * rates[toCurrency];

document.getElementById("result").innerHTML =
"Converted Amount: " + converted.toFixed(2) + " " + toCurrency;

}