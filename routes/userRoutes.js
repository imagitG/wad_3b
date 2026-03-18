const express = require("express");
const router = express.Router();
const User = require("../models/User");
const bcrypt = require("bcryptjs");


// 1️⃣ Register User
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      name,
      email,
      password: hashedPassword
    });

    await user.save();

    res.json({
      message: "User Registered Successfully",
      user
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// 2️⃣ Login User
router.post("/login", async (req, res) => {
  try {

    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.json({ message: "User not found" });
    }

    const match = await bcrypt.compare(password, user.password);

    if (!match) {
      return res.json({ message: "Invalid password" });
    }

    res.json({
      message: "Login Successful",
      user
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// 3️⃣ Show All Users
router.get("/users", async (req, res) => {
  try {

    const users = await User.find();

    res.json(users);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// 4️⃣ Update User
router.put("/update/:id", async (req, res) => {
  try {

    const id = req.params.id;

    const updatedUser = await User.findByIdAndUpdate(
      id,
      req.body,
      { new: true }
    );

    res.json({
      message: "User Updated Successfully",
      updatedUser
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// 5️⃣ Delete User
router.delete("/delete/:id", async (req, res) => {
  try {

    const id = req.params.id;

    await User.findByIdAndDelete(id);

    res.json({
      message: "User Deleted Successfully"
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;