const express = require("express");
const mongoose = require("mongoose");
const User = require("./Models/Users");
const connectDB = require("./config/db");
const cors = require("cors"); 

connectDB();

const app = express();
app.use(cors()); 
app.use(express.json());
const port = 5000;

app.post("/create-user", async (req, res) => {
  console.log("nnnnn", req.body);
  try {
    const { name, lastName, email } = req.body;
    console.log("nnnnn", name, lastName, email);

    const data = new User({ name, lastName, email });
    await data.save();
    res.status(201).json({ message: "user created successfully", data: data });
  } catch (error) {
    console.log("errrrrr");

    res.status(500).json({ message: "server error" });
  }
});
app.get("/get-users", async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json({ message: "users fetched successfully", data: users });
  } catch (error) {
    console.log("errrrrr");
    res.status(500).json({ message: "server error" });
  }
});
app.listen(port, () => {
  console.log(`server is running on port ${port}`);
})