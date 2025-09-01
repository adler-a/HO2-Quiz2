const express = require(`express`);
const app = express();
const PORT = 3000;

app.get(`/`, (req, res) => {
  res.send(`
    <p> KAHIT ANO </p>
    `);
});

app.listen(PORT, () => {
  console.log(`SERVER IS RUNNING`);
});

module.exports = app;