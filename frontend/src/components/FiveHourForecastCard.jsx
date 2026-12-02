import WeatherIcon from "./WeatherIcon";

export default function FiveHourForecastCard({ forecast }) {
    const allHours = forecast.days
        .slice(0, 2)
        .flatMap(day => day.hours);

    const nextFiveHours = allHours
        .filter(hour => hour.datetime > forecast.currentConditions.datetime)
        .slice(0, 5);

    return (
        <div className="flex flex-row justify-between w-150 h-55 items-center bg-white p-8 rounded-3xl drop-shadow-xl">
            {nextFiveHours.map((hour, index) => (
                <div className="flex flex-col items-center gap-2" key={index}>
                    <p className="text-lg text-zinc-900 font-bold">{hour.temp}°F</p>
                    <WeatherIcon name={hour.icon} small={true} />
                    <p className="text-lg text-zinc-900 font-bold">{hour.datetime.slice(0, 5)}</p>
                </div>
            ))}
        </div>
    );
};