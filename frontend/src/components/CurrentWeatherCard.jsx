export default function CurrentWeatherCard() {
    return (
        <div className="flex flex-row justify-between w-150 items-center bg-linear-to-r from-white to-orange-100 p-10 rounded-3xl">
            <div className="flex flex-col items-start gap-10">
                <p className="text-5xl">Temperature</p>
                <p>Location</p>
            </div>
            <p className="text-xl">Weather Icon</p>
        </div>
    );
};