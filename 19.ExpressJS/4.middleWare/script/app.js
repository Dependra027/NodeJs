const express = require('express');
const app = express();

// Middleware to serve static files from the 'public' directory
app.use(express.static('public'));

// Starting the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
