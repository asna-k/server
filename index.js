require("dotenv").config(); // ✅ MUST be first

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const UserModel = require("./models/Users");

const app = express();
app.use(cors());
app.use(express.json());

// ✅ MongoDB connection with proper handling
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ MongoDB Error:", err));

// ✅ Get all users
app.get("/", (req, res) => {
  UserModel.find({})
    .then((users) => res.json(users))
    .catch((err) => res.status(500).json(err));
});

// ✅ Get user by ID
app.get("/getUser/:id", (req, res) => {
  const id = req.params.id;

  UserModel.findById(id)
    .then((user) => res.json(user))
    .catch((err) => res.status(500).json(err));
});

// ✅ Update user
app.put("/updateUser/:id", (req, res) => {
  const id = req.params.id;

  UserModel.findByIdAndUpdate(
    id,
    {
      name: req.body.name,
      email: req.body.email,
      age: req.body.age,
    },
    { new: true } // 👈 returns updated document
  )
    .then((user) => res.json(user))
    .catch((err) => res.status(500).json(err));
});

// ✅ Delete user (FIXED bug)
app.delete("/deleteUser/:id", (req, res) => {
  const id = req.params.id;

  UserModel.findByIdAndDelete(id)
    .then((result) => res.json(result)) // ✅ fixed
    .catch((err) => res.status(500).json(err));
});

// ✅ Create user
app.post("/createUser", (req, res) => {
  UserModel.create(req.body)
    .then((user) => res.json(user))
    .catch((err) => res.status(500).json(err));
});

// ✅ Use env port
const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});