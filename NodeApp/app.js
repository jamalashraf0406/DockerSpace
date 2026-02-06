// Import required module
const express = require('express');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

// Middle API - Return a simple message
app.get('/app/hello', (req, res) => {
    res.json({message: 'Hello from GET API!'});
});

// POST - API -accepts JSON data and echoes it back
app.post('/api/data', (req, res) => {
    const receivedData = req.body;
    res.json({
        message: 'Data received successfully!',
        data: receivedData
    });
});

app.listen(PORT, () => {
    console.log('Server running at http://localhost:${PORT}');
})
