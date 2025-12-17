var overlay = document.querySelector(".overlay")
var popup = document.querySelector(".popup")
var addpopup = document.getElementById("add-popup")

addpopup.addEventListener("click",function(){
    popup.style.display="block"
    overlay.style.display="block"
})

var cancelbutton = document.getElementById("cancel-popup")
cancelbutton.addEventListener("click",function(event){
    event.preventDefault()
    popup.style.display="none"
    overlay.style.display="none"
})

var container = document.querySelector(".container")
var addbook = document.getElementById("add-book")
var booktitle = document.getElementById("book-title-input")
var bookauthor = document.getElementById("book-author-input")
var bookdesc = document.getElementById("book-description-input")

addbook.addEventListener("click",function(event){
    event.preventDefault()
    var div = document.createElement("div")
    div.setAttribute("class","book-container")
    div.innerHTML=`<h2>${booktitle.value}</h2>
            <h5>${bookauthor.value}</h5>
            <p>${bookdesc.value}</p>
            <button onclick="deletebook(event)">Delete</button>`
    container.append(div)
    popup.style.display="none"
    overlay.style.display="none"
})

function deletebook(event){
    event.target.parentElement.remove()
}