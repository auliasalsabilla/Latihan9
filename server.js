import express from "express";
import userRoutes from "./routes/user.routes.js";
import productRoutes from "./routes/products.routes.js";

const app = express();
const PORT = 8001;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.get("/", (req, res) => {
  res.send("Welcome to API Server - Praktikum 9");
});

app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});