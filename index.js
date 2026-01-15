// Pseudo code 

// 1. Set a variable for both the passwords called passwordEl1 and passwordEl2 and get them from the DOM.
// 2. Write a function called Generate Password that does the following:
//   a. Set the 2 empty variables password1 and password2 to an empty string.
// 3. Get a random password of around 15 characters long from the array.
//   a. Use a loop to get the 
// 4. Set the text content of password1 and password2
// 5. Call the Generate Password function when a button is clicked and update the password elements with new passwords.

// These are the given array of characters to use in the password

// Array of characters to use in the password
const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

let passwordEl1 = document.getElementById("password1");
let passwordEl2 = document.getElementById("password2");
let inputEl = document.querySelector(".input-btn");
let copyBtn1 = document.getElementById("copy-btn1");
let copyBtn2 = document.getElementById("copy-btn2");
let toast = document.getElementById("toast");
let toastMessage = document.getElementById("toast-message");

function generatePassword(){
    let password1= "";
    let password2= "";
    for (let i=0; i<15; i++){
        let randomIndex1 = Math.floor(Math.random() *characters.length);
        let randomIndex2 = Math.floor(Math.random() * characters.length)   
        password1 += characters[randomIndex1];
        password2 += characters[randomIndex2];
    }
    passwordEl1.textContent = password1;
    passwordEl2.textContent = password2;
}

// Copy to clipboard function
async function copyToClipboard(text, passwordNumber) {
    try {
        await navigator.clipboard.writeText(text);
        showToast(`Password ${passwordNumber} copied to clipboard!`);
    } catch (err) {
        // Fallback for older browsers
        const textArea = document.createElement("textarea");
        textArea.value = text;
        textArea.style.position = "fixed";
        textArea.style.left = "-999999px";
        textArea.style.top = "-999999px";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        try {
            document.execCommand('copy');
            showToast(`Password ${passwordNumber} copied to clipboard!`);
        } catch (err) {
            showToast("Failed to copy password");
        }
        document.body.removeChild(textArea);
    }
}

// Show toast notification
function showToast(message) {
    toastMessage.textContent = message;
    toast.classList.add("show");
    
    setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}

// Event listeners
inputEl.addEventListener("click", generatePassword);

copyBtn1.addEventListener("click", () => {
    const password = passwordEl1.textContent;
    if (password) {
        copyToClipboard(password, 1);
    }
});

copyBtn2.addEventListener("click", () => {
    const password = passwordEl2.textContent;
    if (password) {
        copyToClipboard(password, 2);
    }
});