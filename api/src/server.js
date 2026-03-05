const app = require('./app');

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`API server running on http://localhost:${PORT}`);
});