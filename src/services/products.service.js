import { getAllProducts } from "../models/products.model";

export const listProducts = async () => {
  try {
    const products = await getAllProducts();
    return products;
  } catch (error) {
    console.error("Error al obtener alimentos:", error);
    throw error;
  }
};
export const findProductById = async (id) => {
  try {
    const product = await getProductById(id);
    return product;
  } catch (error) {
    console.error("Error al obtener el producto:", error);
    throw error;
  }
};
