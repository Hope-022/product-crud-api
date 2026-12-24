import express from "express";

const app = express();
const PORT = 3000;

// Lets Express read JSON sent in a request body
app.use(express.json());

// In-memory storage: resets whenever the server restarts
const products = [];
let nextId = 1;

const isValidName = (name) => typeof name === "string" && name.trim() !== "";
const isValidPrice = (price) => typeof price === "number" && price > 0;

// A test route
app.get("/", (req, res) => {
  res.send("Product API is running");
});

// Create a product
app.post("/products", (req, res) => {
  const { name, price, description } = req.body ?? {};

if (!isValidName(name) || !isValidPrice(price)) {
  return res.status(400).json({ message: "A name and a positive price are required" });
}
  const product = { id: nextId++, name, price };

  products.push(product);
  res.status(201).json(product);
});

// Get all products
app.get("/products", (req, res) => {
  res.json(products);
});

// Get a product by ID
app.get("/products/:id", (req, res) => {
  const product = products.find((p) => p.id === Number(req.params.id));
  if (!product) return res.status(404).json({ message: "Product not found" });

  res.json(product);
});

// Update a product
app.put("/products/:id", (req, res) => {
  const product = products.find((p) => p.id === Number(req.params.id));
  if (!product) return res.status(404).json({ message: "Product not found" });

  const { name, price, description } = req.body ?? {};

if (
  (name !== undefined && !isValidName(name)) ||
  (price !== undefined && !isValidPrice(price))
) {
  return res.status(400).json({ message: "Invalid name or price" });
}
  product.name = name ?? product.name;
  product.price = price ?? product.price;
  product.description = description ?? product.description;

  res.json(product);
});

// Delete a product
app.delete("/products/:id", (req, res) => {
  const index = products.findIndex((p) => p.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ message: "Product not found" });

  products.splice(index, 1);
  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});