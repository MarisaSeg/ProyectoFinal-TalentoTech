import { Router } from "express";
import {
  getAllProducts,
  getProductById,
  createProduct,
  deleteProduct,
} from "../controllers/products.controller.js";
import { login } from "../controllers/auth.controller.js";

const router = Router();

/*todos los productos*/
router.get("/", getAllProducts);
//Uno
router.get("/:id", getProductById);
//crear
router.post("/create", createProduct);
//eliminar
router.delete("/:id", deleteProduct);
//login
router.post("/login", login);
export default router;

