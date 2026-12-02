const getForecast = (req, res) => {
    res.status(200).json({
        status: "ok",
        message: "Forecast data will eventually be displayed here"
    });
};

module.exports = { getForecast };