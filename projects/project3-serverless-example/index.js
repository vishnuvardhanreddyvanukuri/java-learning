const express = require('express');
const app = express();
const PORT = process.env.PORT || 6000;

app.get('/api/hello', (req,res) => {
  res.json({ message: 'Hello from serverless-style endpoint!' });
});

app.listen(PORT, ()=> console.log(`Serverless example running on http://localhost:${PORT}`));
