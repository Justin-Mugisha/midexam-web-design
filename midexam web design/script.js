var b1Element = document.getElementById("btnB1");
var b2Element = document.getElementById("btnB2");

b1Element.addEventListener("click", function() {
    var checkConfirm = confirm("click ok to continue or cancel go back");
    
    if (checkConfirm === true) {
        runPromptValidation();
    }
});

b2Element.addEventListener("click", function() {
    runPromptValidation();
});

function runPromptValidation() {
    var userInput = prompt("enter values");
    
    if (userInput === null) {
        return; 
    }
    
    if (userInput === "justin") {
        window.location.href = "exit.html";
    } else {
        alert("this is an incorrect value");
    }
}