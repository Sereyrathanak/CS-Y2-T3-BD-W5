import { useEffect, useState } from 'react';
import axios from 'axios';

export default function ArticleFilter() {
  const [articles, setArticles] = useState([]);
  const [journalists, setJournalists] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedJournalistId, setSelectedJournalistId] = useState('');
  const [selectedCategoryId, setSelectedCategoryId] = useState('');

  useEffect(() => {
    fetchArticles();
    fetchJournalists();
    fetchCategories();
  }, []);

  const fetchArticles = () => {
    axios.get('http://localhost:5000/articles')
      .then(res => setArticles(res.data))
      .catch(err => console.error(err));
  };

  const fetchJournalists = () => {
    axios.get('http://localhost:5000/journalists')
      .then(res => setJournalists(res.data))
      .catch(err => console.error(err));
  };

  const fetchCategories = () => {
    axios.get('http://localhost:5000/categories')
      .then(res => setCategories(res.data))
      .catch(err => console.error(err));
  };

  const applyFilter = () => {
    // Build query string: ?journalistId=1&categoryId=2
    const params = new URLSearchParams();
    if (selectedJournalistId) params.append('journalistId', selectedJournalistId);
    if (selectedCategoryId)   params.append('categoryId', selectedCategoryId);

    const query = params.toString();
    const url = query
      ? `http://localhost:5000/articles?${query}`
      : 'http://localhost:5000/articles';

    axios.get(url)
      .then(res => setArticles(res.data))
      .catch(err => console.error(err));
  };

  const resetFilter = () => {
    setSelectedJournalistId('');
    setSelectedCategoryId('');
    fetchArticles();
  };

  return (
    <div>
      <h2>Articles</h2>
      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
        <label>Filter by Journalist:</label>
        <select value={selectedJournalistId} onChange={(e) => setSelectedJournalistId(e.target.value)}>
          <option value="">All Journalists</option>
          {journalists.map(j => <option key={j.id} value={j.id}>{j.name}</option>)}
        </select>

        <label>Filter by Category:</label>
        <select value={selectedCategoryId} onChange={(e) => setSelectedCategoryId(e.target.value)}>
          <option value="">All Categories</option>
          {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>

        <button onClick={applyFilter}>Apply Filters</button>
        <button onClick={resetFilter}>Reset Filters</button>
      </div>

      <ul>
        {articles.map(article => (
          <li key={article.id}>
            <strong>{article.title}</strong><br />
            <small>By Journalist #{article.journalistId} | Category #{article.categoryId}</small>
          </li>
        ))}
      </ul>
    </div>
  );
}