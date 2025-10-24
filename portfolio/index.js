const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine','ejs');
app.set('views', path.join(__dirname, 'views'));
app.use('/static', express.static(path.join(__dirname,'static')));

const projects = [
  { name: "Project 1 — Express REST API", repo: "../projects/project1-express-api", live: "" },
  { name: "Project 2 — Socket.IO Chat", repo: "../projects/project2-socketio-chat", live: "" },
  { name: "Project 3 — Serverless Example", repo: "../projects/project3-serverless-example", live: "" },
];

app.get('/', (req, res) => {
  res.render('index', { projects });
});

app.listen(PORT, () => {
  console.log(`Portfolio site listening on http://localhost:${PORT}`);
});
