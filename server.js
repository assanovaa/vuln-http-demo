/* server.js — fixed */
require('dotenv').config();
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Secrets now come from .env
const API_KEY = process.env.API_KEY || 'not_set';

app.get('/', (req, res) => {
  res.send('Hello from secure server');
});

// Safe error endpoint — does not expose stack or secrets
app.get('/boom', (req, res) => {
  try {
    throw new Error('Test error occurred');
  } catch (error) {
    console.error('Internal error:', error.message);
    res.status(500).send('Something went wrong. Please contact admin.');
  }
});

// Safe endpoint — does not reveal the API key
app.get('/show-api-key', (req, res) => {
  res.send('API Key is securely stored on the server');
});

app.listen(PORT, () => console.log(`Server listening on ${PORT}`));
