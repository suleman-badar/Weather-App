import cold from './cold.jpg';
import cloudy from './cloudy.jpg';
import sunny from './sunny.jpg';
import rainy from './rainy.jpg';

export default function Info({ response }) {
    console.log(response);
    console.log(response.name);
    let date = new Date(Date.now());
    let dateNow = date.toLocaleDateString("en-US", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });
    const tempC = response?.main ? (response.main.temp - 273.15).toFixed(1) : null;
    const image = tempC <= 10 ? cold : tempC <= 25 ? cloudy : tempC <= 50 ? sunny : rainy;
    return (
        <div className="flex items-center justify-around gap-4 my-24 mx-12">
            <img src={image} alt="Weather condition" className="w-32 h-32 object-cover rounded-full"></img>
            <div className="flex flex-col justify-start items-start">
                <div className="text-4xl py-4 text-black font-bold">{response.name}</div>
                <div className="text-lg text-black">{dateNow}</div>
                <div className="text-lg text-black">{response.weather?.[0]?.description}</div>
            </div>
            <div className="temp text-7xl px-8 text-black ">{tempC}</div>
            <div className="flex flex-col justify-start items-start">
                <div className="text-6xl py-4 text-black">&deg;C</div>
                <div className="text-lg text-black">Humidity: {response?.main ? (response.main.humidity) : ""}%</div>
                <div className="text-lg text-black">Wind: {response?.wind ? (response.wind.speed) : ""}km/h</div>
            </div>
        </div>
    );
}