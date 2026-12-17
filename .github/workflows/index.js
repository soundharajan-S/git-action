const express = require('express');
const app = express();

// Render ku ithu mukkiyam - PORT ah inga irunthu edukkanum
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send(`
    <h1>Vanakkam Macha! 🔥</h1>
    <p>Node.js App Working!</p>
    <p>CI/CD Deploy Success!</p>
    <p>Time: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}</p>
  `);
});

// Health check - Render itha check pannum
app.get('/health', (req, res) => {
  res.json({ status: "OK", message: "Server is Live Macha" });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
