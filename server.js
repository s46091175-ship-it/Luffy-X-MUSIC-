const express = require('express');
const axios = require('axios');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/tg', async (req, res) => {
  try {
    const { key, q } = req.query;

    // Validate inputs
    if (!key || !q) {
      return res.status(400).json({
        success: false,
        error: 'Missing required parameters: key and q'
      });
    }

    // Forward request to the original API
    const targetURL = `https://osint.invalidayushh.workers.dev/tg?key=${encodeURIComponent(key)}&q=${encodeURIComponent(q)}`;
    const response = await axios.get(targetURL);

    // Check if target response is successful
    if (response.data && response.data.success === true) {
      // Clone the original response
      const modifiedResponse = JSON.parse(JSON.stringify(response.data));

      // Replace developer credit with your own
      modifiedResponse.developer = "@LUFFY_497 🔥⚡";

      // Send the modified response
      return res.json(modifiedResponse);
    } else {
      // If target returns an error, just forward it
      return res.status(500).json({
        success: false,
        error: 'Target API returned an error',
        details: response.data
      });
    }
  } catch (error) {
    console.error('Proxy Error:', error.message);

    // Handle network errors gracefully
    return res.status(502).json({
      success: false,
      error: 'Unable to reach target API',
      details: error.message
    });
  }
});

// Health check endpoint (useful for Render)
app.get('/', (req, res) => {
  res.send('Proxy API is running!');
});

app.listen(PORT, () => {
  console.log(`Proxy server listening on port ${PORT}`);
});