import { useEffect } from "react";
import { useState } from "react";

function GetData() {
    const [data, setData] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch("http://localhost:5000/get-users");
                const result = await response.json();
                setData(result.data);
            } catch (error) {
                console.error("Error fetching data:", error);
            }
        };

        fetchData();
    }, []);

    return (
        <div>
            <h1>Get Data Component</h1>
            {data.length > 0 ? (
                <ul>
                    {data.map((item) => (
                        <div key={item.id}>
                            <li>{item.name}</li>
                            <li>{item.email}</li>
                        </div>
                    ))}
                </ul>
            ) : (
                <p>No data available.</p>
            )}
        </div>
    );
}

export default GetData;
