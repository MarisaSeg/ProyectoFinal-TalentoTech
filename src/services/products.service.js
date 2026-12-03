import { getAllProducts } from "../models/products.model";

export const listProducts = async () => {
  try {
    const products = await getAllProducts();
  } catch (error) {
    console.error("Error al obtener alimentos:", error);
    throw error;
  }
  return await getAllProducts();
};
