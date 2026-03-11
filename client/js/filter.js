import { getBooks } from "./api.js"

const list = document.getElementById("filtered-book-list")
const select = document.getElementById("status-filter")

const params = new URLSearchParams(window.location.search)

let status = params.get("status") || "all"

select.value = status

function createRow(book){

const progress = book.pages ? Math.floor((book.pages_read/book.pages)*100) : 0

const li = document.createElement("li")
li.className="book-item"

li.innerHTML = `
<span>${book.title}</span>
<span>${book.author}</span>
<div class="progress-container">
<div class="progress-bar" style="width:${progress}%"></div>
</div>
<span>${book.status}</span>
`

return li
}

function render(data){

list.innerHTML = `
<li class="book-header">
<span>Title</span>
<span>Author</span>
<span>Progress</span>
<span>Status</span>
</li>
`

data.forEach(book=>{
list.appendChild(createRow(book))
})

}

async function load(){

const books = await getBooks()

let filtered = books

if(status!=="all"){
filtered = books.filter(b=>b.status===status)
}

render(filtered)

}

document.getElementById("apply-filter").addEventListener("click",()=>{

const value = select.value

window.location.href=`filtered.html?status=${value}`

})

load()