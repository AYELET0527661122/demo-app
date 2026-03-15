const express = require('express');
const cors = require('cors');
const app = express();
const port = 4000;

app.use(cors());
app.use(express.json());

app.get('/api/message', (req, res) => {
  res.json({ text: 'שלום! ההודעה הזו מגיעה מהשרת ב-EC2 ☁️' });
});

app.listen(port, () => {
  console.log(`Backend server running on port ${port}`);
});
