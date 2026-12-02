export default function WeatherIcon({ name, small }) {
    return small ? (
        <img src={`/weathericons/${name}.svg`} alt={`${name} icon`} className="w-16 h-16" />
    ) : (
        <img src={`/weathericons/${name}.svg`} alt={`${name} icon`} className="w-32 h-32" />
    );
}