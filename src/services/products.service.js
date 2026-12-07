import {
  getAllProducts,
  getProductById,
  createProduct,
  deleteProduct,
} from "../models/products.model.js";

const validateProductData = (productData) => {
  // Validar que productData sea un objeto
  if (!productData || typeof productData !== "object") {
    throw new Error("Los datos del producto deben ser un objeto");
  }
  // Validar campos obligatorios
  const name =
    typeof productData.name === "string" ? productData.name.trim() : "";
  const category =
    typeof productData.category === "string" ? productData.category.trim() : "";
  const description =
    typeof productData.description === "string"
      ? productData.description.trim()
      : "";
  const rawImage =
    typeof productData?.imageUrl === "string"
      ? productData.imageUrl
      : typeof productData?.imageURL === "string"
        ? productData.imageURL
        : typeof productData?.image === "string"
          ? productData.image
          : "";
  const imageURL = rawImage.trim();
  if (!imageURL || !/^https?:\/\//i.test(imageURL)) {
    throw new Error(
      "El campo imageUrl es obligatorio y debe ser una url valida",
    );
  }

  const price = typeof productData.price === "number" ? productData.price : "";

  if (!name) {
    throw new Error(
      "El campo name es obligatorio y debe ser una cadena de texto",
    );
  }
  if (!category) {
    throw new Error(
      "El campo category es obligatorio y debe ser una cadena de texto",
    );
  }
  if (!description) {
    throw new Error(
      "El campo description es obligatorio y debe ser una cadena de texto",
    );
  }

  if (typeof price !== "number" || price < 0) {
    throw new Error("El precio debe ser un número positivo");
  }
  return { ...productData, imageURL };
};

// Función para obtener todos los productos

export const listProducts = async () => {
  try {
    const products = await getAllProducts();
  } catch (error) {
    console.error("Error al obtener productos:", error);
    throw error;
  }
  return await getAllProducts();
};

// Función para obtener un producto por su ID
export const findProductById = async (id) => {
  try {
    const product = await getProductById(id);
    if (!product) {
      const error = new Error("Producto no encontrado");
      error.status = 404;
      throw error;
    }
  } catch (error) {
    console.error("Error al obtener el producto por ID:", error);
    throw error;
  }

  return await getProductById(id);
};

// Función para agregar un nuevo producto
export const addProduct = async (productData) => {
  let validatedData;
  try {
    validatedData = validateProductData(productData);

    if (!validatedData) {
      const error = new Error("Datos de producto inválidos");
      error.status = 400;
      throw error;
    }
  } catch (error) {
    console.error("Error al validar los datos del producto:", error);
    throw error;
  }
  return await createProduct(validatedData);
};

// Función para eliminar un producto por su ID
export const removeProduct = async (id) => {
  const cleanId = typeof id === "string" ? id.trim() : undefined;
  if (!cleanId) {
    const error = new Error("ID de producto inválido");
    error.status = 400;
    throw error;
  }
  return await deleteProduct(cleanId);
};
