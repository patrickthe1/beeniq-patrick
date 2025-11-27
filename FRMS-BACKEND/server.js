const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());


app.get('/api/films', (req, res) => {
  const sql = 'SELECT * FROM films';
  db.query(sql, (err, results) => {
    if (err) {
      console.error('Error fetching films:', err);
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(results);
  });
});


app.get('/api/films/:id', (req, res) => {
  const { id } = req.params;
  const sql = 'SELECT * FROM films WHERE film_id = ?';
  db.query(sql, [id], (err, results) => {
    if (err) {
      console.error('Error fetching film:', err);
      return res.status(500).json({ error: 'Database error' });
    }
    if (results.length === 0) {
      return res.status(404).json({ message: 'Film not found' });
    }
    res.json(results[0]);
  });
});


app.post('/api/films', (req, res) => {
  const { title, category, director, duration, recording_date, status } = req.body;
  

  if (!title || !category || !director || !duration || !recording_date || !status) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  const sql = 'INSERT INTO films (title, category, director, duration, recording_date, status) VALUES (?, ?, ?, ?, ?, ?)';
  db.query(sql, [title, category, director, duration, recording_date, status], (err, result) => {
    if (err) {
      console.error('Error inserting film:', err);
      return res.status(500).json({ error: 'Database error' });
    }
    res.status(201).json({ message: 'Film added successfully', filmId: result.insertId });
  });
});


app.put('/api/films/:id', (req, res) => {
  const { id } = req.params;
  const { title, category, director, duration, recording_date, status } = req.body;

  const sql = 'UPDATE films SET title = ?, category = ?, director = ?, duration = ?, recording_date = ?, status = ? WHERE film_id = ?';
  db.query(sql, [title, category, director, duration, recording_date, status, id], (err, result) => {
    if (err) {
      console.error('Error updating film:', err);
      return res.status(500).json({ error: 'Database error' });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Film not found' });
    }
    res.json({ message: 'Film updated successfully' });
  });
});


app.delete('/api/films/:id', (req, res) => {
  const { id } = req.params;
  const sql = 'DELETE FROM films WHERE film_id = ?';
  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error('Error deleting film:', err);
      return res.status(500).json({ error: 'Database error' });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Film not found' });
    }
    res.json({ message: 'Film deleted successfully' });
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
