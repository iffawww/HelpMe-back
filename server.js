const express = require('express');
const fs = require('fs');
const app = express();
const PORT = 3000;

app.use(express.json());

// Fungsi baca dan simpan data
function getBooks() {
  const data = fs.readFileSync('books.json');
  return JSON.parse(data);
}

function saveBooks(data) {
  fs.writeFileSync('books.json', JSON.stringify(data, null, 2));
}

// CREATE
app.post('/books', (req, res) => {
  const books = getBooks();
  const newBook = req.body;
  books.push(newBook);
  saveBooks(books);
  res.json({ message: 'Buku berhasil ditambahkan', data: newBook });
});

// READ
app.get('/books', (req, res) => {
  res.json(getBooks());
});

// READ by ID
app.get('/books/:id', (req, res) => {
  const books = getBooks();
  const book = books.find(b => b.id == req.params.id);
  book ? res.json(book) : res.status(404).json({ message: 'Buku tidak ditemukan' });
});

// UPDATE
app.put('/books/:id', (req, res) => {
  const books = getBooks();
  const index = books.findIndex(b => b.id == req.params.id);
  if (index !== -1) {
    books[index] = { ...books[index], ...req.body };
    saveBooks(books);
    res.json({ message: 'Buku berhasil diperbarui', data: books[index] });
  } else {
    res.status(404).json({ message: 'Buku tidak ditemukan' });
  }
});

// DELETE
app.delete('/books/:id', (req, res) => {
  const books = getBooks();
  const filtered = books.filter(b => b.id != req.params.id);
  if (filtered.length !== books.length) {
    saveBooks(filtered);
    res.json({ message: 'Buku berhasil dihapus' });
  } else {
    res.status(404).json({ message: 'Buku tidak ditemukan' });
  }
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});