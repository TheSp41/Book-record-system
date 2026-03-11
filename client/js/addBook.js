import { addBook } from "./api.js"

const form = document.getElementById("add-book-form")

form.addEventListener("submit", async e=>{

e.preventDefault()

const title = form.title.value
const author = form.author.value
const pages = Number(form.pages.value)
const pages_read = Number(form.pagesRead.value)

const progress = pages ? Math.floor((pages_read/pages)*100) : 0

let status="reading"

if(progress===0) status="unread"
if(progress===100) status="read"

await addBook({
title,
author,
pages,
pages_read,
status
})

window.location.href="index.html"

})