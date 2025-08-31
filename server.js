// 1. Import the Express library
const express = require('express');

// 2. Create an instance of an Express application
const app = express();

// 3. Define the port the server will run on
// Use the environment's port if available, otherwise default to 3000
const PORT = process.env.PORT || 3000;

// This is our in-memory storage. It's just an array.
// It will be reset every time the server restarts.
const messages = [];

// 4. Add Middleware
// This line tells Express to automatically parse incoming JSON data from requests.
// This is how we'll get the name, email, and message from the POST request.
app.use(express.json());


// 5. Define the API Endpoints (Routes)

// --- GET /contact ---
// This endpoint returns all the messages currently stored in our 'messages' array.
app.get('/contact', (req, res) => {
    console.log('GET request received for /contact');
    res.status(200).json(messages);
});

// --- POST /contact ---
// This endpoint receives a new message and adds it to our 'messages' array.
app.post('/contact', (req, res) => {
    console.log('POST request received for /contact');

    // Get the name, email, and message from the request body
    const { name, email, message } = req.body;

    // Basic validation: Check if all required fields are present
    if (!name || !email || !message) {
        // If something is missing, send a 400 Bad Request error
        return res.status(400).json({ error: 'Name, email, and message are required.' });
    }

    // Create a new message object
    const newMessage = {
        name: name,
        email: email,
        message: message,
        receivedAt: new Date().toISOString() // Add a timestamp for when it was received
    };

    // Add the new message to our in-memory array
    messages.push(newMessage);

    console.log('New message added:', newMessage);

    // Send a 201 Created response back with the message we just added
    res.status(201).json(newMessage);
});


// 6. Start the server
// This line tells our application to listen for incoming requests on the specified PORT.
app.listen(PORT, () => {
    console.log(`Server is running successfully on http://localhost:${PORT}`);
});

