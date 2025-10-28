const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

let outputSpot1El = document.getElementById("output-spot-1-el");
let outputSpot2El = document.getElementById("output-spot-2-el");
let passwordLength = 17;

function generatePasswords(){
    outputSpot1El.textContent = "";
    outputSpot2El.textContent = "";
    for (i = 0; i < passwordLength + 1; i++){
        let randomIndex1 = Math.floor(Math.random() * characters.length);
        let randomIndex2 = Math.floor(Math.random() * characters.length);
        outputSpot1El.textContent += characters[randomIndex1];
        outputSpot2El.textContent += characters[randomIndex2];
    }
}


