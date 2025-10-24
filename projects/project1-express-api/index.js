const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

let items = [{id:1, name:'Sample item'}];

app.get('/api/items', (req,res) => res.json(items));
app.post('/api/items', (req,res) => {
  const item = { id: items.length+1, name: req.body.name || 'unnamed' };
  items.push(item);
  res.status(201).json(item);
});

app.listen(PORT, ()=> console.log(`Express API running on http://localhost:${PORT}`));
