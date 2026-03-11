import { getBook, updateBook } from "./api.js"

const form = document.getElementById("edit-book-form")

const params = new URLSearchParams(window.location.search)

const id = params.get("id")
if(!id){
alert("Book ID missing")
window.location.href="index.html"
}

async function loadBook(){

const book = await getBook(id)

form.title.value = book.title
form.author.value = book.author
form.pages.value = book.pages
form.pagesRead.value = book.pages_read

}

form.addEventListener("submit", async e=>{

e.preventDefault()

const title = form.title.value
const author = form.author.value
const pages = Number(form.pages.value)
var pages_read = Number(form.pagesRead.value)
let progress = pages ? Math.floor((pages_read/pages)*100) : 0
if(form.read.checked===true) {
    progress=100;
    pages_read=pages;
}
let status="reading"

if(progress===0) status="unread"
if(progress===100) status="read"

await updateBook(id,{
title,
author,
pages,
pages_read,
status
})

window.location.href="index.html"

})

loadBook()