const router = require("express").Router()
const db = require("../db")

router.get("/", async(req,res)=>{
const books = await db.query("SELECT * FROM books")
res.json(books.rows)
})

router.get("/:id", async(req,res)=>{
const {id} = req.params
const book = await db.query("SELECT * FROM books WHERE id=$1",[id])
res.json(book.rows[0])
})

router.post("/", async(req,res)=>{
const {title,author,pages,pages_read,status} = req.body

const newBook = await db.query(
"INSERT INTO books(title,author,pages,pages_read,status) VALUES($1,$2,$3,$4,$5) RETURNING *",
[title,author,pages,pages_read,status]
)

res.json(newBook.rows[0])
})

router.put("/:id", async(req,res)=>{
const {id} = req.params
const {title,author,pages,pages_read,status} = req.body

await db.query(
"UPDATE books SET title=$1,author=$2,pages=$3,pages_read=$4,status=$5 WHERE id=$6",
[title,author,pages,pages_read,status,id]
)

res.json({message:"updated"})
})

router.delete("/:id", async(req,res)=>{
const {id} = req.params

await db.query("DELETE FROM books WHERE id=$1",[id])

res.json({message:"deleted"})
})

module.exports = router