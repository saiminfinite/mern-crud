const express = require("express");
const mongoose = require("mongoose");
const User = require("./Models/Users");

const app = express();
app.use(express.json());

app.post("/create-user", async (req, res) => {
  console.log("nnnnn", req.body);
  try {
    const { name, lastName, email } = req.body;

    const data = new User({ name, lastName, email });
    await data.save();
    res.status(201).json({ message: "user created successfully", data: data });
  } catch (error) {
    console.log("errrrrr");

    res.status(500).json({ message: "server error" });
  }
});

export default app;