import {
  getAllProducts,
  getProductById,
  createProduct,
  deleteProduct,
  updateProductById,
} from "../models/products.model.js";

// Función para obtener todos los productos

export const listProducts = async () => {
  return await getAllProducts();
};

// Función para obtener un producto por su ID
export const findProductById = async (id) => {
  return await getProductById(id);
};

// Función para agregar un nuevo producto
export const addProduct = async (productData, id = null) => {
  if (id) {
    return updateProductById(id, productData);
  } else {
    return await createProduct(productData);
  }
};

// Función para eliminar un producto por su ID
export const removeProduct = async (id) => {
  return await deleteProduct(id);
};
