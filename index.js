import express from "express";
import cors from "cors";
import productsRouter from "./src/routes/products.router.js";
import authRouter from "./src/routes/auth.router.js";

const app = express(); //crea la aplicación de express
const PORT = process.env.PORT || 3000; // Puerto en el que se ejecutará la aplicación

app.use(cors());
app.use(express.json());
app.get("/", (req, res) => {
  res.send("Bienvenido a la API de productos para mascotas");
});

app.use("/api/products", productsRouter); //ruta para todos los alimentos

app.use("/auth", authRouter); //ruta para login

app.use((req, res) => {
  res.status(404).json({ error: "Ruta no encontrada" });
});

app.listen(PORT, () => {
  console.log("Servidor escuchando en http://localhost:${PORT}");
});
