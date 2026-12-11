

const placeholder = document.getElementById("placeholder")
console.log(placeholder)
const result = document.getElementById("result")
console.log(result)
const button = document.getElementById("button")
console.log(button)


button.addEventListener("click", function(){
    let number = Number(placeholder.value);
    result.innerHTML = "";
    for(let i = 1; i <= 10; i++){
        let calculation = i * number;
    result.innerHTML += `${i} * ${number} = ${calculation} <br>`;
}  
})