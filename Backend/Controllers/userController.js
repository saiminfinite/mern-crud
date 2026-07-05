const User = require("../Models/Users");

const createUser = async (req, res) => {
  try {
    const { name, lastName, email } = req.body;

    if (!name || !lastName || !email) {
      return res
        .status(400)
        .json({ message: "name, lastName, and email are required" });
    }

    const data = new User({ name, lastName, email });
    await data.save();

    res.status(201).json({ message: "user created successfully", data });
  } catch (error) {
    console.error("create-user error:", error.message);
    res.status(500).json({ message: "server error" });
  }
};

const getUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json({ message: "users fetched successfully", data: users });
  } catch (error) {
    console.error("get-users error:", error.message);
    res.status(500).json({ message: "server error" });
  }
};

const updateUser = async (req, res) => {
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

    res
      .status(200)
      .json({ message: "User updated successfully", data: updatedUser });
  } catch (error) {
    console.error("update-user error:", error.message);
    res.status(500).json({ message: "server error" });
  }
};

const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedUser = await User.findByIdAndDelete(id);

    if (!deletedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res
      .status(200)
      .json({ message: "User deleted successfully", data: deletedUser });
  } catch (error) {
    console.error("delete-user error:", error.message);
    res.status(500).json({ message: "server error" });
  }
};

module.exports = {
  createUser,
  getUsers,
  updateUser,
  deleteUser,
};
