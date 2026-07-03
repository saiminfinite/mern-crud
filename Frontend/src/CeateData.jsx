import axios from "axios";
import { useState } from "react";

function CraeteData() {
  
  const [name, setName] = useState("");
  const [mail, setMail] = useState("");

 

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (name.trim() === "" || mail.trim() === "") {
      alert("fillAllFields", "Please fill all fields.");
      return;
    }
    

    try {
      const response = await axios.post(
        "http://localhost:5000/create-user",
        {
          name: name,
          email: mail,
        }
      );
      setMail("");
      setName("");
      console.log("Success:", response.data, response);
      alert("createdSuccess", "Post created successfully.");
    } catch (error) {
      console.log(error);
      alert("createError", "Unable to create post. Please try again.");
    }
  };

  return (
    <section className="create-panel">
      <div className="section-heading">
       
        <h2>createData</h2>
      </div>

      <form className="create-form" onSubmit={handleSubmit}>
        <label>
          <span>Name</span>
          <input
            type="text"
            placeholder={"Enter a name"}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>

        <label>
          <span>Mail</span>
          <input
            type="text"
            placeholder={"Enter an email"}
            value={mail}
            onChange={(e) => setMail(e.target.value)}
          />
         
        </label>

        <button type="submit">Create</button>
      </form>
    </section>
  );
}

export default CraeteData;
