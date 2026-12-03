import { listProducts, findProductById } from "../services/products.service.js";

export const getProducts = async (req, res) => {
  try {
    const products = await listProducts();
    res.status(200).json(products);
  } catch (error) {
    console.error("Error fetching alimentos:", error);
    res.status(500).json({ error: "Error al obtener alimentos" });
  }
};

export const getProductById = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await findProductById(id);
    if (!product) {
      return res.status(404).json({ error: "Producto no encontrado" });
    }
    res.status(200).json(product);
  } catch (error) {
    console.error("Error fetching product by ID:", error);
    res.status(500).json({ error: "Producto no encontrado" });
  }
};
