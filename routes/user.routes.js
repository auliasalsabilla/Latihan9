import express from "express";
import { authBearer } from "../middlewares/auth.middleware.js";
import { 
  getAllUsers, 
  getUserById, 
  createUser, 
  updateUser, 
  deleteUser 
} from "../controllers/user.controller.js";

const router = express.Router();

// Proteksi semua route dengan authBearer
router.use(authBearer);

router.get("/", getAllUsers);
router.get("/:id", getUserById);
router.post("/", createUser);
router.put("/:id", updateUser);
router.delete("/:id", deleteUser);

export default router;