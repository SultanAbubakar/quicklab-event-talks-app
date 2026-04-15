const express = require('express');
const path = require('path');
const app = express();
const port = 3000; // You can change this port if needed

// Serve static files from the current directory (where index.html is)
app.use(express.static(path.join(__dirname)));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
  console.log('Press Ctrl+C to stop the server.');
});
