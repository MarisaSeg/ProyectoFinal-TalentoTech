import express from "express";
import cors from "cors";
import productsRouter from "./src/routes/products.router.js";
import authRouter from "./src/routes/auth.router.js";
const app = express(); //crea la aplicación de express

app.use(cors());

app.use(express.json());
app.get("/", (req, res) => {
  res.send("Bienvenido a la API de alimentos");
});

app.use("/api/products", productsRouter); //ruta para todos los alimentos
/*app.use("/api/products/:id", productsRouter); //ruta para un alimento por id
app.use("/api/products/createProduct", productsRouter);
app.use("/api/products/delete/:id", productsRouter); //ruta para eliminar un alimento por id*/
app.use("/api/auth", authRouter); //ruta para login

app.use((req, res) => {
  res.status(404).json({ error: "Ruta no encontrada" });
});

//Puerto en el que se ejecutará la aplicación
const PORT = 3000;
app.listen(PORT, () => {
  console.log("Servidor en http://localhost:3000");
});
