const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("API is running");
});

// MongoDB connection
mongoose
  .connect("mongodb://127.0.0.1:27017/carDB")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

// Model
const Car = mongoose.model(
  "Car",
  new mongoose.Schema({
    name: { type: String, required: true },
    price: { type: Number, required: true },
    description: String,
  })
);

// Routes
app.get("/api/cars", async (req, res) => {
  const cars = await Car.find();
  res.json(cars);
});

app.post("/api/cars", async (req, res) => {
  const car = new Car(req.body);
  await car.save();
  res.json(car);
});

app.delete("/api/cars/:id", async (req, res) => {
  await Car.findByIdAndDelete(req.params.id);
  res.json({ message: "Car deleted" });
});

// Server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
