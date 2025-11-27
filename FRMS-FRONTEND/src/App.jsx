import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import FilmList from './pages/FilmList';
import AddFilm from './pages/AddFilm';
import EditFilm from './pages/EditFilm';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<FilmList />} />
          <Route path="/add" element={<AddFilm />} />
          <Route path="/edit/:id" element={<EditFilm />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
