let display = document.getElementById("display")

function insert(value){

let start = display.selectionStart
let end = display.selectionEnd

display.value =
display.value.substring(0,start)
+ value +
display.value.substring(end)

display.focus()

display.selectionStart =
display.selectionEnd =
start + value.length

}

function clearDisplay(){

display.value = ""

}

function calculate(){

try{

let result = math.evaluate(display.value)

display.value = result

}

catch{

display.value = "Error"

}

}