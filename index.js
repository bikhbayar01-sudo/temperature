const bie =document.getElementById("bie")
const input2 =document.getElementById("input2")
const select =document.getElementById("select")
const select2 =document.getElementById("select2")
const button = document.getElementById("button")
const result = document.getElementById("result")


button.addEventListener("click",function() {
    if( select.value === "cels" && select2.value === "celsius") {
        result.textContent = input2.value + "°C"
    }
     else if( select.value === "cels" && select2.value === "fahrenheit"){
        result.textContent =(Number(input2.value) - 32) *(9/5)
    }
    else if( select.value === "fahren" && select2.value === "fahrenheit"){
        result.textContent=input2.value + "°F"
    }
    else(select.value === "fahren" && select2.value === "")

})

