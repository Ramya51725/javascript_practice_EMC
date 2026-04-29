var input = document.querySelector("input")

function add(element){
    input.value = input.value + element
}

function cancel(){
    input.value = ""
}

function del(){
    input.value = input.value.slice(0,length-1)
}

function total(){
    input.value = eval(input.value)
}