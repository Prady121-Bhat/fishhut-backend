import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

// Middleware
app.use(cors({
  origin: "*"
}));
app.use(express.json());

// ============================
// ✅ MongoDB Connection
// ============================
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// ============================
// ✅ Product Schema
// ============================
const productSchema = new mongoose.Schema({
  name: String,
  img: String,
  category: String,
});

const Product = mongoose.model("Product", productSchema);

// ============================
// ✅ Routes
// ============================

// Root test
app.get("/", (req, res) => {
  res.send("Fish Hut API Running 🚀");
});

// GET all products
app.get("/products", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ADD product
app.post("/products", async (req, res) => {
  try {
    const newProduct = new Product(req.body);
    await newProduct.save();
    res.json(newProduct);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============================
// ✅ Start Server
// ============================
const PORT = process.env.PORT || 8004;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});