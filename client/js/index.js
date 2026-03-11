import { getBooks, deleteBook } from "./api.js"

const list = document.getElementById("book-list")
const search = document.getElementById("search-input")

let books = []

function createBookRow(book){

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
<div class="book-act">
    
    <button><a href="editBook.html?id=${book.id}">Edit</a></button>
    <button data-id="${book.id}" class="delete-btn">Delete</button>
</div>

`

return li
}

function renderBooks(data){

list.innerHTML = `
<li class="book-header">
<span>Title</span>
<span>Author</span>
<span>Progress</span>
<span>Status</span>
<span>Action</span>
</li>
`

data.forEach(book=>{
list.appendChild(createBookRow(book))
})

}

function updateStats(){

const total = books.length
const read = books.filter(b=>b.status==="read").length
const unread = books.filter(b=>b.status==="unread").length

const totalEl = document.getElementById("total-books")
const readEl = document.getElementById("read-books")
const unreadEl = document.getElementById("unread-books")

if(totalEl) totalEl.textContent = total
if(readEl) readEl.textContent = read
if(unreadEl) unreadEl.textContent = unread
}

search.addEventListener("input",()=>{

const q = search.value.toLowerCase()

const filtered = books.filter(b=>
b.title.toLowerCase().includes(q) ||
b.author.toLowerCase().includes(q)
)

renderBooks(filtered)

})
list.addEventListener("click", async e => {

if(e.target.classList.contains("delete-btn")){

const id = e.target.dataset.id

await deleteBook(id)

init()

}

})

async function init(){

books = await getBooks()

renderBooks(books)

updateStats()

}

init()