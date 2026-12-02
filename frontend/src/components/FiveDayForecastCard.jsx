import WeatherIcon from "./WeatherIcon";

function spliceString(string, start) {
    return string.slice(start);
}

export default function FiveHourForecastCard({ forecast }) {
    return (
        <div className="flex flex-row justify-between w-150 h-55 items-center bg-white p-8 rounded-3xl drop-shadow-xl">
            {forecast.days.slice(0, 5).map((day, index) => (
                <div className="flex flex-col items-center gap-2" key={index}>
                    <p className="text-lg text-zinc-900 font-bold">{day.temp}°F</p>
                    <WeatherIcon name={day.icon} small={true} />
                    <p className="text-lg text-zinc-900 font-bold">{spliceString(day.datetime, 5)}</p>
                </div>
            ))}
        </div>
    );
};