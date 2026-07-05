import { useEffect, useState } from "react";
import axios from "axios";
import CraeteData from "./CeateData";
import { MdDeleteOutline } from "react-icons/md";
import { BiSolidMessageEdit } from "react-icons/bi";



function GetData() {
    const [data, setData] = useState([]);

    const fetchData = async () => {
        try {
            const response = await axios.get("http://localhost:5000/get-users");
            setData(response.data.data);
        } catch (error) {
            console.error("Error fetching data:", error);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleDelete = async (id) => {
        try {
            await axios.delete(`http://localhost:5000/delete-user/${id}`);
            fetchData();
        } catch (error) {
            console.error("Error deleting data:", error);
        }
    };


    const handleUpdate = async (id) => {
       console.log("Update user with ID:", id);
    };

    return (
        <>
            <CraeteData fetchData={fetchData} />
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
                                    <button
                                        className=" px-3 py-1  float-right  transition duration-300"
                                        onClick={() => { handleDelete(item._id) }}
                                    >
                                        <MdDeleteOutline />
                                    </button>
                                    <button
                                        className=" px-3 py-1  float-right  transition duration-300"
                                        onClick={() => { handleUpdate(item._id) }}
                                    >
                                        <BiSolidMessageEdit />
                                    </button>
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
        </>
    );
}

export default GetData;
