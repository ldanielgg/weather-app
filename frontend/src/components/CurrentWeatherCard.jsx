import WeatherIcon from "./WeatherIcon";

export default function CurrentWeatherCard({ forecast }) {
    return (
        <div className="flex flex-row justify-between w-150 h-45 items-center bg-linear-to-r from-white to-orange-100 p-8 rounded-3xl drop-shadow-xl">
            <div className="flex flex-col items-start gap-5">
                <p className="text-7xl text-zinc-900">{forecast.currentConditions?.temp}°F</p>
                <p className="text-lg text-zinc-500">{forecast.resolvedAddress}</p>
            </div>
            <WeatherIcon name={forecast.currentConditions?.icon} small={false} />
        </div>
    );
};