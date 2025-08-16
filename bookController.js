function uuidv4() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}


const books = [
  {
    id: "a1f5c2e0-3b8d-4f6a-9f3e-1a2b3c4d5e6f",
    title: "Cien años de soledad",
    author: "Gabriel García Márquez",
    year: 1967
  },
  {
    id: "b2e6d3f1-4c9e-5a7b-8g4h-2b3c4d5e6f7g",
    title: "1984",
    author: "George Orwell",
    year: 1949
  },
  {
    id: "c3f7e4g2-5d0f-6b8c-9h5i-3c4d5e6f7g8h",
    title: "Don Quijote de la Mancha",
    author: "Miguel de Cervantes",
    year: 1605
  }
].map(b => ({
  ...b,
  id: /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(b.id) ? b.id : uuidv4()
}));

function validate(body) {
  const errors = [];
  if (!body || typeof body.title !== 'string' || body.title.trim() === '') {
    errors.push({ field: 'title', message: 'title es requerido (string no vacío)' });
  }
  if (!body || typeof body.author !== 'string' || body.author.trim() === '') {
    errors.push({ field: 'author', message: 'author es requerido (string no vacío)' });
  }
  const yearNum = Number(body && body.year);
  if (!Number.isInteger(yearNum)) {
    errors.push({ field: 'year', message: 'year es requerido (entero)' });
  }
  return { ok: errors.length === 0, errors, yearNum };
}


exports.listBooks = (req, res) => {
  res.json({ count: books.length, data: books });
};


exports.getBookById = (req, res) => {
  const { id } = req.params;
  const book = books.find(b => b.id === id);
  if (!book) return res.status(404).json({ error: 'Libro no encontrado' });
  res.json(book);
};


exports.createBook = (req, res) => {
  const { ok, errors, yearNum } = validate(req.body);
  if (!ok) return res.status(422).json({ errors });

  const { title, author } = req.body;
  const newBook = { id: uuidv4(), title: title.trim(), author: author.trim(), year: yearNum };
  books.push(newBook);
  res.status(201).json(newBook);
};


exports.updateBook = (req, res) => {
  const { id } = req.params;
  const idx = books.findIndex(b => b.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Libro no encontrado' });

  const { ok, errors, yearNum } = validate(req.body);
  if (!ok) return res.status(422).json({ errors });

  const { title, author } = req.body;
  books[idx] = { ...books[idx], title: title.trim(), author: author.trim(), year: yearNum };
  res.json(books[idx]);
};


exports.deleteBook = (req, res) => {
  const { id } = req.params;
  const idx = books.findIndex(b => b.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Libro no encontrado' });
  books.splice(idx, 1);
  res.status(204).send();
};


exports.__books = books;
