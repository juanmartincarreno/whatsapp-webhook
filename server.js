const express = require('express');
const app = express();
const port = 3000;

// This is your Verify Token. Make sure it's the same string you enter in the Meta App Dashboard.
const VERIFY_TOKEN = "test-admissions-token-fidu-123";

app.get('/webhook', (req, res) => {
  let mode = req.query['hub.mode'];
  let token = req.query['hub.verify_token'];
  let challenge = req.query['hub.challenge'];

    // This is the essential part of the verification logic:
    if (mode && token) {
        if (mode === 'subscribe' && token === VERIFY_TOKEN) {
            console.log('WEBHOOK_VERIFIED');
            // Your code must send back this challenge value
            res.status(200).send(challenge);
        } else {
            // If the token doesn't match, send an error
            res.sendStatus(403);
        }
    }
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});