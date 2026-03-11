
const API_URL = "http://localhost:3000/books"

export async function getBooks(){
const res = await fetch(API_URL)
return res.json()
}

export async function getBook(id){
const res = await fetch(`${API_URL}/${id}`)
return res.json()
}

export async function addBook(book){
await fetch(API_URL,{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify(book)
})
}

export async function updateBook(id,book){
await fetch(`${API_URL}/${id}`,{
method:"PUT",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify(book)
})
}

export async function deleteBook(id){
await fetch(`${API_URL}/${id}`,{
method:"DELETE"
})
}