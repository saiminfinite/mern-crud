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

// Create a new user-----------------
app.post("/create-user", async (req, res) => {
  try {
    const { name, lastName, email } = req.body;

    if (!name || !lastName || !email) {
      return res
        .status(400)
        .json({ message: "name, lastName, and email are required" });
    }

    const data = new User({ name, lastName, email });
    await data.save();
    res.status(201).json({ message: "user created successfully", data: data });
  } catch (error) {
    console.error("create-user error:", error.message);
    res.status(500).json({ message: "server error" });
  }
});

// Get all users------------------------
app.get("/get-users", async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json({ message: "users fetched successfully", data: users });
  } catch (error) {
    console.log("errrrrr");
    res.status(500).json({ message: "server error" });
  }
});

// Update a user by ID------------------------
app.put("/update-user/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { name, lastName, email } = req.body;

    if (!name || !lastName || !email) {
      return res
        .status(400)
        .json({ message: "name, lastName, and email are required" });
    }

    const updatedUser = await User.findByIdAndUpdate(
      id,
      { name, lastName, email },
      { new: true }
    );

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({ message: "User updated successfully", data: updatedUser });
  } catch (error) {
    console.error("update-user error:", error.message);
    res.status(500).json({ message: "server error" });
  }
});

// Delete a user by ID------------------------
app.delete("/delete-user/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const deletedUser = await User.findByIdAndDelete(id);

    if (!deletedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({ message: "User deleted successfully", data: deletedUser });
  } catch (error) {
    // console.error("delete-user error:", error.message);
    res.status(500).json({ message: "server error" });
  }
});

app.listen(port, () => {
  console.log(`server is running on port ${port}`);
})
