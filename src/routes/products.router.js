import { Router } from "express";
import {
  getAllProducts,
  getProductById,
  createProduct,
  deleteProduct,
} from "../controllers/products.controller.js";
import { login } from "../controllers/auth.controller.js";
import { validateProductData } from "../services/products.service.js";

const router = Router();

/*todos los productos*/
router.get("/", getAllProducts);
//Uno
router.get("/:id", getProductById);
//crear
router.post("/create", createProduct);
//eliminar
router.delete("/:id", deleteProduct);

router.post("/", validateProductData, createProduct);
export default router;
