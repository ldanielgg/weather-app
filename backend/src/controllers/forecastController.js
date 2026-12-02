const getForecast = async (req, res) => {
    try {
        const apiResponse = await fetch("https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/Atlanta,US?unitGroup=us");
        if (!apiResponse.ok) {
            return res.status(apiResponse.status).json({
                error: `External API failed with status ${apiResponse.status}`
            });
        }
        const data = await apiResponse.json();
        res.status(200).json(data);
    } catch (error) {
        console.error("Error fetching external API:", error);
        res.status(500).json({ error: "Failed to fetch external API" });
    }
};

module.exports = { getForecast };