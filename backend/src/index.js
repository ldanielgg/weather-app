const express = require("express");
const cors = require("cors");

const app = express();
const port = 3000;
app.use(cors());

const healthRoutes = require("./routes/health");
const forecastRoutes = require("./routes/forecast");

app.use("/api/health", healthRoutes);
app.use("/api/forecast", forecastRoutes);

if (require.main === module) {
    app.listen(port, () => {
        console.log(`Raincheck backend running on port ${port}`);
    });
};

module.exports = { app };