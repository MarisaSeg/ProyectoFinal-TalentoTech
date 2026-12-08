import { Router } from "express";
import {
  getAllProducts,
  getProductById,
  createProduct,
  deleteProduct,
  updateProduct,
} from "../controllers/products.controller.js";
import { validateProductData } from "../middlewares/validateProductData.js";
import { authenticateToken } from "../middlewares/auth.middleware.js";
const router = Router();

/*todos los productos*/
router.get("/", getAllProducts);
//Uno
router.get("/:id", getProductById);
//crear
router.post("/create", authenticateToken, validateProductData, createProduct);

//eliminar
router.delete("/:id", authenticateToken, deleteProduct);
//actualizar
router.put("/:id", authenticateToken, validateProductData, updateProduct);

export default router;
