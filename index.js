import express from "express";

const app = express();
const PORT = 3000;

// Lets Express read JSON sent in a request body
app.use(express.json());

// A test route
app.get("/", (req, res) => {
  res.send("Product API is running");
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});