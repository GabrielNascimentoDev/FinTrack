const income = document.querySelector("#income")
const expanse = document.querySelector("#expanse")
const addIncome = document.querySelector("#addIncome")
const addExpanse = document.querySelector("#addExpanse")
const generalIncome = document.querySelector(".general_income")
const generalExpanse = document.querySelector(".general_expanse")
const incomeText = document.querySelector(".income_text")
const expanseText = document.querySelector(".expanse_text")
const incomeTextInput = document.querySelector("#income_text_input")
const expanseTextInput = document.querySelector("#expanse_text_input")
const balance = document.querySelector(".balance_text")


let sumIncome = 0
let sumExpanse = 0


addIncome.addEventListener("click", addIncomes)
addIncome.addEventListener("click", somar)
addExpanse.addEventListener("click", addExpanses)
addExpanse.addEventListener("click", somar)




function addIncomes(){
    const incomeValue = Number(income.value)
    const incomeTextValue = incomeTextInput.value
    const novoElementoIncome = document.createElement("p")
    if(incomeValue > 0){
        sumIncome += incomeValue
        generalIncome.innerText = `${sumIncome.toLocaleString("pt-BR", {style: "currency", currency: "BRL"})}`
        novoElementoIncome.textContent = `${incomeTextValue}  ${incomeValue.toLocaleString("pt-BR", {style: "currency", currency: "BRL"})}`
        incomeText.appendChild(novoElementoIncome)
        income.value = ""  
        incomeTextInput.value = ""
    } else{
        alert("Insira um numero maior que 0")
    }
}

function addExpanses(){
    const expanseValues = Number(expanse.value)
    const expanseTextValue = expanseTextInput.value
    const newElementExpanse = document.createElement("p")
    newElementExpanse.textContent = `${expanseTextValue} ${expanseValues.toLocaleString("pt-BR", {style: "currency", currency: "BRL"})}`
    if(expanseValues > 0){
        sumExpanse += expanseValues
        generalExpanse.innerText = `${sumExpanse.toLocaleString("pt-BR", {style: "currency", currency: "BRL"})}`
        expanseText.appendChild(newElementExpanse)
        expanse.value = ""
    } else{
        alert("Insira um numero maior que 0")
    }
}

function somar(){
    let balanceCount = sumIncome - sumExpanse
    balance.innerText = `${balanceCount.toLocaleString("pt-BR", {style: "currency", currency: "BRL"})}`
}