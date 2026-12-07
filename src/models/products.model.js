import { collection, getDocs, doc, getDoc, addDoc, deleteDoc } from "firebase/firestore";
import { db } from "../config/firebase.js";

const productsCollection = collection(db, "products");

// Función para obtener todos los productos
export const getAllProducts = async () => {
  try {
    const snapshot = await getDocs(productsCollection);
    const products = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    console.log("Productos obtenidos:", products);
    return products;
  } catch (error) {
    console.error("Error al obtener productos:", error);
  }
};

// Función para obtener un producto por su ID
export const getProductById = async (id) => {
  try {
    const docRef = doc(db, "products", id);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() };
    } else {
      console.log("No such document!");
      return null;
    }
  } catch (error) {
    console.error("Error al obtener el producto:", error);
    throw error;
  }
};

// Función para crear un nuevo producto
export const createProduct = async (productData) => {
  try {
    const docRef = await addDoc(productsCollection, productData);
    return { id: docRef.id, ...productData };
  } catch (error) {
    console.error("Error al agregar el producto:", error);
    throw error;
  }
};

// Función para eliminar un producto por su ID
export const deleteProduct = async (id) => {
  try {
    const docRef = doc(db, "products", id);
  const docSnap = await getDoc(docRef);
  
  if (docSnap.exists()) {
    const deletedData= { id: docSnap.id, ...docSnap.data() };
    await deleteDoc(docRef);
    console.log("Producto eliminado:", id);
    return deletedData;
  }else {
    console.log("No such document!");
    return null;
  }
}catch (error) {
    console.error("Error al eliminar el producto:", error);
    throw error;
  }};
