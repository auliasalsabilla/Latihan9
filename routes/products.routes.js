import express from "express";
import { 
  getAllProducts, 
  getProductById, 
  createProduct, 
  updateProduct, 
  deleteProduct 
} from "../controllers/products.controller.js";
import { authBearer } from "../middlewares/auth.middleware.js";

const router = express.Router();

// GET all products (tidak perlu auth)
router.get("/", getAllProducts);

// GET product by ID (tidak perlu auth)
router.get("/:id", getProductById);

// POST create new product (perlu auth)
router.post("/", authBearer, createProduct);

// PUT update product (perlu auth)
router.put("/:id", authBearer, updateProduct);

// DELETE product (perlu auth)
router.delete("/:id", authBearer, deleteProduct);

export default router;