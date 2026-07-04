import { useEffect, useState } from "react";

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
        <div className="min-h-screen bg-gray-100 py-10">
            <div className="max-w-4xl mx-auto px-5">
                <h1 className="text-4xl font-bold text-center text-blue-600 mb-8">
                    User List
                </h1>

                {data.length > 0 ? (
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {data.map((item) => (
                            <div
                                key={item._id}
                                className="bg-white rounded-xl shadow-lg p-5 hover:shadow-2xl transition duration-300"
                            >
                                <div className="space-y-2">
                                    <p>
                                        <span className="font-semibold text-gray-700">
                                            First Name:
                                        </span>{" "}
                                        {item.name}
                                    </p>

                                    <p>
                                        <span className="font-semibold text-gray-700">
                                            Last Name:
                                        </span>{" "}
                                        {item.lastName}
                                    </p>

                                    <p className="break-all">
                                        <span className="font-semibold text-gray-700">
                                            Email:
                                        </span>{" "}
                                        {item.email}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="flex justify-center items-center mt-20">
                        <p className="text-xl text-gray-500">
                            No Data Available 😔
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default GetData;