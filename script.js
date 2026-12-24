console.log("application started");

function greet(){
    document.getElementById("message").innerHTML = "Hello Everyone!"
}
function showDate(){
    document.getElementById("message").innerText = new Date().toLocaleDateString();
}
function clearMessage() {
    document.getElementById("message").innerText = "";
}