import Search from "./Search";
import Info from "./Info";
import { useState, useEffect } from "react";
// import "./Container.css"
export default function Container() {
    const URL = "https://api.openweathermap.org/data/2.5/weather";
    const API_KEY = "5e8d16a64c27b8211fe67a7b9c25b21a";
    let [response, setResponse] = useState("lahore");
    let [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        getData("lahore");
    }, []);

    let getData = async (city) => {
        setLoading(true); // Start loading
        setError(null);
        try {
            let res = await fetch(`${URL}?q=${city}&appid=${API_KEY}`);
            let resJson = await res.json();
            if (resJson.cod === "404") {
                setError("City not found! Please try again.");
                setResponse(null); // clear old data
                return;
            }

            setError(null);
            setResponse(resJson);
        } catch (err) {
            setError("Something went wrong. Please try again.");
            console.log(err);
        }
        setLoading(false);
    }
    return (
        <div className="w-[90%] h-[500px] bg-blue-400 rounded-lg shadow-lg py-8 items-center justify-center">
            <Search getData={getData} />
            {loading && <div className="text-white text-lg font-semibold animate-pulse">Loading...</div>}
            {error && <div className="text-red-500 font-bold">{error}</div>}
            {!loading && response && <Info response={response} />}
        </div>
    );
}