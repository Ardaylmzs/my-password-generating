function calculate(){
    const totalAmount = document.getElementById("total-amount")
    const principalAmount = document.getElementById("principal");
    const rateAmount = document.getElementById("rate");
    const yearsAmount = document.getElementById("years");

    let principal = Number(principalAmount.value);
    let rate = Number(rateAmount.value / 100);
    let years = Number(yearsAmount.value);

    if(principal < 0 || isNaN(principal)){
        principal = 0;
        principalInput.value = 0;
    }
    if(rate < 0 || isNaN(rate)){
        rate = 0;
        rateInput.value = 0;
    }
    if(years < 0 || isNaN(years)){
        years = 0;
        yearsInput.value = 0;
    }


    const result = principal * Math.pow((1 + rate / 1), 1 * years);

    totalAmount.textContent = result.toLocaleString(undefined ,{style :"currency" , currency :"USD"});
}