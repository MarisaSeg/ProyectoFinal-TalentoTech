import { listProducts } from "../services/products.service.js";

export const getProducts = async (req, res) => {
  try {
    const products = await listProducts();
    res.status(200).json(products);
  } catch (error) {
    console.error("Error fetching alimentos:", error);
    res.status(500).json({ error: "Error al obtener alimentos" });
  }
};
