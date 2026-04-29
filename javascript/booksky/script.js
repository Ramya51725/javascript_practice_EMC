var button = document.getElementById("add_pop_btn")

var popupoverlay = document.querySelector(".popupoverlay")
var popupbox = document.querySelector(".popupbox")
var cancel_button = document.querySelector(".cancel_popup") 
var container = document.querySelector(".container")
var add_book = document.getElementById( "add_book")
var book_title = document.getElementById("book_title")
var book_author = document.getElementById("book_author")
var desc = document.getElementById("book_desc")
var form = document.getElementById("form")


button.addEventListener("click" ,()=>{
    popupoverlay.style.display = "block"
    popupbox.style.display = "block"

})

cancel_button.addEventListener("click" ,(event)=>{
    event.preventDefault()
    popupoverlay.style.display ="none"
    popupbox.style.display ="none"
})

add_book.addEventListener("click" ,()=>{
     event.preventDefault() 
    var new_book = document.createElement("div")
    new_book.setAttribute("class" ,"book_container")
    new_book.innerHTML = `
    <h2>${book_title.value}</h2>
    <h5>${book_author.value}</h5>
    <p>${desc.value}</p>
    <button onclick="delete_book(event)">Delete</button>
    `
    container.appendChild(new_book)
    form.reset()
    
    popupoverlay.style.display ="none"
    popupbox.style.display ="none"
})

function delete_book(event){
    event.target.parentElement.remove()
}

