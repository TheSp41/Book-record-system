# Library Manager

A full-stack **Library Record Management System** that allows users to manage and track their personal reading collection.

The application supports adding, editing, filtering, and tracking reading progress of books through a clean dashboard-style interface. It demonstrates integration between a **Vanilla JavaScript frontend, Express backend, and PostgreSQL database**.

---

## Features

### Book Management
- Add new books with title, author, and total pages
- Edit existing book entries
- Delete books from the collection
- Automatically determine reading status

### Reading Progress
- Track pages read
- Visual progress bar for reading completion
- Status automatically calculated:
  - Unread
  - Reading
  - Read

### Search
- Real-time search by title or author

### Filtering
Books can be filtered by:
- Read
- Unread
- Currently reading

Filters can be applied through:
- Dashboard statistics
- Dedicated filter page

### Dashboard Statistics
Displays:
- Total books
- Books read
- Books unread

Each statistic is clickable and opens a filtered view.

---

## Tech Stack

### Frontend
- HTML5
- CSS3
- Vanilla JavaScript (ES Modules)

### Backend
- Node.js
- Express.js

### Database
- PostgreSQL

### Other
- REST API
- Fetch API

---

## Project Structure

```
library-manager
│
├── public
│   ├── pages
│   │   ├── index.html
│   │   ├── addBook.html
│   │   ├── editBook.html
│   │   └── filtered.html
│   │
│   ├── js
│   │   ├── api.js
│   │   ├── index.js
│   │   ├── addBook.js
│   │   ├── editBook.js
│   │   └── filter.js
│   │
│   └── styles.css
│
├── server
│   ├── server.js
│   ├── db.js
│   └── routes
│       └── books.js
│
├── package.json
└── README.md
```

---

## Database Schema

PostgreSQL table used for storing books:

```sql
CREATE TABLE books(
id SERIAL PRIMARY KEY,
title TEXT NOT NULL,
author TEXT NOT NULL,
pages INT,
pages_read INT,
status TEXT
);
```

---

## API Endpoints

### Get All Books

```
GET /api/books
```

Returns all books stored in the database.

---

### Get Single Book

```
GET /api/books/:id
```

Returns a specific book.

---

### Add Book

```
POST /api/books
```

Example request body:

```json
{
"title": "Atomic Habits",
"author": "James Clear",
"pages": 320,
"pages_read": 120,
"status": "reading"
}
```

---

### Update Book

```
PUT /api/books/:id
```

Updates an existing book entry.

---

### Delete Book

```
DELETE /api/books/:id
```

Removes a book from the database.

---

## Setup Instructions

### 1. Clone the repository

```
git clone https://github.com/yourusername/library-manager.git
cd library-manager
```

---

### 2. Install dependencies

```
npm install
```

---

### 3. Setup PostgreSQL database

Create database:

```sql
CREATE DATABASE library;
```

Create table:

```sql
CREATE TABLE books(
id SERIAL PRIMARY KEY,
title TEXT NOT NULL,
author TEXT NOT NULL,
pages INT,
pages_read INT,
status TEXT
);
```

---

### 4. Configure database connection

Edit `server/db.js`:

```
user: "postgres"
password: "your_password"
database: "library"
```

---

### 5. Start the server

```
node server/server.js
```

Server runs on:

```
http://localhost:3000
```

---

### 6. Run the frontend

Open `index.html` using Live Server or your browser.

The frontend communicates with the Express API.

---

## Example Workflow

1. Add a new book
2. Enter pages read
3. Progress bar updates
4. Status automatically changes
5. Use filters to view specific books

---
