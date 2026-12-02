const express = require("express");
const app = express();
const port = 3000;

app.get('/api', (req, res) => {
    res.send("Server is running!");
});

app.listen(port, () => {
    console.log(`Raincheck backend running on port ${port}`);
});