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

// Proteksi semua route dengan authBearer
router.use(authBearer);

router.get("/", getAllProducts);
router.get("/:id", getProductById);
router.post("/", createProduct);
router.put("/:id", updateProduct);
router.delete("/:id", deleteProduct);

export default router;