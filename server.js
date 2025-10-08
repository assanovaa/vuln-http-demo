
const express = require('express');
const config = require('./config.json'); // файл с паролем в репо
const app = express();
const PORT = process.env.PORT || 3000;

const API_KEY = 'hardcoded_secret_123';

app.get('/', (req, res) => {
  res.send('Hello from vulnerable server');
});


app.get('/boom', (req, res) => {
  // здесь намеренно используем пароль из config чтобы показать утечку
  throw new Error(`Test error — DB password: ${config.db.password}`);
});


app.get('/show-api-key', (req, res) => {
  res.send(`API KEY: ${API_KEY}`);
});

app.use((err, req, res, next) => {
  res.status(500).send(`<pre>${err.stack}</pre>`);
});

app.listen(PORT, () => console.log(`Server listening on ${PORT}`));
