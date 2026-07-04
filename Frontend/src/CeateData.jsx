import axios from "axios";
import { useState } from "react";
import { MdDeleteOutline } from "react-icons/md";


function CraeteData({ fetchData }) {
  const [name, setName] = useState("");
  const [lastName, setLastName] = useState("");
  const [mail, setMail] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (name.trim() === "" || lastName.trim() === "" || mail.trim() === "") {
      alert("Please fill all fields.");
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:5000/create-user",
        {
          name: name,
          lastName: lastName,
          email: mail,
        }
      );
      setMail("");
      setLastName("");
      setName("");
      // console.log("Success:", response.data, response);
      alert("Post created successfully.");
    } catch (error) {
      // console.log(error);
      alert(error.response?.data?.message || "Unable to create post. Please try again.");
    }
    fetchData()
  };

  return (
    <section className="p-10 max-w-4xl mx-auto bg-white rounded-lg shadow-md">
      <div className="text-center mb-8 font-bold text-2xl text-orange-500">
        <h2>Create Data</h2>
      </div>

      <form className="grid grid-cols-2 gap-2" onSubmit={handleSubmit}>
        <label>
          <span className="m-1 text-xl text-orange-300">Name</span>
          <input
            className="border border-gray-300 rounded-md p-2 w-50"
            type="text"
            placeholder={"Enter a name"}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>

        <label>
          <span className="m-1 text-xl text-orange-300">Last Name</span>
          <input
            className="border border-gray-300 rounded-md p-2 w-50"
            type="text"
            placeholder={"Enter a last name"}
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
          />
        </label>

        <label>
          <span className="m-1 text-xl text-orange-300">Mail</span>
          <input
            className="border border-gray-300 rounded-md p-2 w-50"
            type="text"
            placeholder={"Enter an email"}
            value={mail}
            onChange={(e) => setMail(e.target.value)}
          />
        </label>

        <button
          className="bg-orange-300 text-white py-2 px-4 rounded-md hover:bg-orange-600 mt-4 w-50"
          type="submit">
          Create
        </button>
      </form>
    </section>
  );
}

export default CraeteData;
