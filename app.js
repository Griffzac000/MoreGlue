let name = prompt("What is your name?");

if(name === null) {
    name = "Anonymous Wizard";
}else if (name.trim() === ""){
    name = "Nameless Wonder"
}else{
    name = name.trim();
}

const nameSpan = document.getElementById("studentName");
nameSpan.innerText = name;

let luckyInput = prompt("Pick a lucky number (0-100)");
let luckyNumber = parseInt(luckyInput);

function fixLucky(lucky){
    if (isNaN(lucky)){
        return "You don't have a lucky number!"
    } else {
        return lucky.toString();
    }
}
let luckyOutput = fixLucky(luckyNumber);

const luckyNumberSpan = document.getElementById("luckyNumber");
luckyNumberSpan.innerText = luckyOutput;

const facts = [name, luckyOutput];

const ulElement = document.createElement("ul")

for(const fact of facts){
    const liElement = document.createElement("li");
    liElement.innerText = fact.toString();
    ulElement.appendChild(liElement);
}



const body = document.getElementById("content");

const my_script = document.createElement("my_script");

body.insertBefore(ulElement, my_script  );


