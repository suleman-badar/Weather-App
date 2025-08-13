import { useState } from "react";
// import './Search.css'
export default function Search({ getData }) {

    let [city, setCity] = useState("");
    function handleChange(event) {
        setCity(event.target.value);
    }
    function handleSubmission(event) {
        event.preventDefault();
        setCity("");
        getData(city);
    }
    return (
        <div >
            < form className="flex gap-2 max-w-xl mx-auto my-2">
                < input placeholder="Enter a city"
                    type="text"
                    name="city"
                    value={city}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-white"
                ></input >
                <button type="submit" onClick={handleSubmission}
                    className="px-4 py-2 text-white bg-blue-500 rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                > Search</button>
            </form >
        </div >
    )
}