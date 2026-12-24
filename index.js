import express from "express";

const app = express();
const PORT = 3000;

// Lets Express read JSON sent in a request body
app.use(express.json());

// In-memory storage: resets whenever the server restarts
const products = [];
let nextId = 1;

// A test route
app.get("/", (req, res) => {
  res.send("Product API is running");
});

// Create a product
app.post("/products", (req, res) => {
  const { name, price } = req.body;
  const product = { id: nextId++, name, price };

  products.push(product);
  res.status(201).json(product);
});

// Get all products
app.get("/products", (req, res) => {
  res.json(products);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});