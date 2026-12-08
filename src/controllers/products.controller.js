import {
  listProducts,
  findProductById,
  addProduct,
  removeProduct,
} from "../services/products.service.js";
// Función para obtener todos los productos
export const getAllProducts = async (req, res) => {
  try {
    const products = await listProducts();
    res.status(200).json(products);
    if (!products) {
      return res.status(404).json({ error: "No se encontraron productos" });
    }
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).json({ error: "Error al obtener los productos" });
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
export const createProduct = async (req, res) => {
  try {
    const newProduct = await addProduct(req.body);
    res.status(201).json({
      message: "Producto creado exitosamente",
      product: newProduct,
    });
  } catch (error) {
    console.error("Error creating product:", error);
    if (error.status === 400) {
      return res.status(400).json({ error: error.message });
    }
    res.status(500).json({ error: "Error al crear el producto" });
  }
};
export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedProduct = await removeProduct(id);
    if (!deletedProduct) {
      return res.status(404).json({ error: "Producto no encontrado" });
    }
    res.status(200).json({
      message: "Producto eliminado exitosamente",
      product: deletedProduct,
    });
  } catch (error) {
    console.error("Error deleting product:", error);
    if (error.status === 400) {
      return res.status(400).json({ error: error.message });
    }
    res.status(500).json({ error: "Error al eliminar el producto" });
  }
};
export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedProduct = await addProduct(req.body, id);
    if (!updatedProduct) {
      return res.status(404).json({ error: "Producto no encontrado" });
    }
    res.status(200).json({
      message: "Producto actualizado exitosamente",
      product: updatedProduct,
    });
  } catch (error) {
    console.error("Error updating product:", error);
    if (error.status === 400) {
      return res.status(400).json({ error: error.message });
    }
    res.status(500).json({ error: "Error al actualizar el producto" });
  }
};
