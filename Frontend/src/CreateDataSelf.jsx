// function CreateDataSelf() {
//     return( <>
//             <h1>Create Data Self Component</h1>
//             <div>
//                 <input type="text" placeholder="Enter data" />
//                 <button>Create</button>
//             </div>
//             {/* Add your form or data input elements here */}
//         </>
//     );
// }
// export default CreateDataSelf;


import { useState } from "react";

function CreateDataSelf() {
  const [data, setData] = useState("");
    const [newData, setNewData] = useState("");

  console.log("newData", newData);

  const handleCreate = () => {
    setNewData([data,...data]); // You can call your API here
  };

  return (
    <>
      <h1>Create Data Self Component</h1>

      <div>
        <input
          type="text"
          placeholder="Enter data"
          value={data}
          onChange={(e) => setData(e.target.value)}
        />

        <button onClick={handleCreate}>Create</button>
      </div>
    </>
  );
}

export default CreateDataSelf;