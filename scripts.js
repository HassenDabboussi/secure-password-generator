const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

let outputSpot1El = document.getElementById("output-spot-1-el");
let outputSpot2El = document.getElementById("output-spot-2-el");
let errorSpotEl = document.getElementById("error-spot");
console.log(errorSpotEl)


function generatePasswords(){
    let passwordLengthEl = document.getElementById("pswd-length").value;
    console.log(passwordLengthEl)
    let passwordLength = parseInt(passwordLengthEl)
    console.log(passwordLength)
    outputSpot1El.textContent = "";
    outputSpot2El.textContent = "";
    if(passwordLength < 8 || passwordLength > 18){
        errorSpotEl.textContent = "A secure password should at least contain 8 characters and for practicality it must contain 18 or fewer characters!"
    } else{
        errorSpotEl.textContent = ""
        for (i = 0; i < passwordLength; i++){
            let randomIndex1 = Math.floor(Math.random() * characters.length);
            let randomIndex2 = Math.floor(Math.random() * characters.length);
            outputSpot1El.textContent += characters[randomIndex1];
            outputSpot2El.textContent += characters[randomIndex2];
        }
    }
}

function copyPassword(element) {
    navigator.clipboard.writeText(element.textContent).then(() => {
        alert("Password copied to clipboard!");
    }).catch(err => {
        console.error("Failed to copy: ", err);
    });
}


