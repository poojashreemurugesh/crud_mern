// Load Packages
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// Create Express App
const app = express();
app.use(express.json());
app.use(cors());

// Database Connect
mongoose.connect("mongodb://127.0.0.1:27017/bit")
  .then(() => console.log("Bit MongoDB Connected"))
  .catch(err => console.log("Connection Error:", err));

// Model + Schema
const Person = mongoose.model(
  "Person",
  new mongoose.Schema({
    name: String,
    age: Number,
    email: String,
    department: String,
    phone: Number,
    address: String,
    year: String
  }),
  "student"
);

// Read Route
app.get("/", async (req, res) => {
  try {
    const people = await Person.find().sort({ name: 1 });
    res.json(people);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Create Route
app.post("/", async (req, res) => {
  try {
    const people = await Person.create({
      name: req.body.name,
      age: Number(req.body.age),
      email: req.body.email,
      department: req.body.department,
      phone: Number(req.body.phone),
      address: req.body.address,
      year: Number(req.body.year)
    });
    res.status(201).json(people);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// Update Route
app.put("/:id", async (req, res) => {
  try {
    const updated = await Person.findByIdAndUpdate(
      req.params.id,
      {
        name: req.body.name,
        age: Number(req.body.age),
        email: req.body.email,
        department: req.body.department,
        phone: Number(req.body.phone),
        address: req.body.address,
        year: Number(req.body.year)
      },
      { new: true }
    );
    if (!updated) return res.status(400).json({ error: "Not Found" });
    res.json(updated);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// Delete CRUD
app.delete("/:id", async (req, res) => {
  try {
    const deleted = await Person.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Not Found" });
    res.json({ ok: true });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// Start Server
app.listen(4000, () =>
  console.log("Server is running in http://localhost:4000")
);