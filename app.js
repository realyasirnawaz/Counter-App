const number = document.querySelector('h1')

function IncrementHandler() {
   ++number.textContent
    
}
function ResetHandler() {
    number.textContent = 0
    
}
function DecrementHandler() {
    number.textContent = number.textContent - 1
    
}