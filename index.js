import express from "express";
import cors from "cors";
import productsRouter from "./src/routes/products.router.js";
const app = express(); //crea la aplicación de express

app.use(cors());
app.use(express.json());
//ruta inicial para verificar que la API funciona correctamente
app.get("/", (req, res) => {
  res.send("Api funcionando");
});
/*
app.get("/api/products", (req, res) => {
  res.json({
    productos: [
      {
        id: 1,
        nombre: "Producto 1",
        precio: 10.99,
      },
    ],
  });
});*/

app.use("/api/products", productsRouter); //ruta para los alimentos
app.use;
//Puerto en el que se ejecutará la aplicación
const PORT = 3000;
app.listen(PORT, () => {
  console.log("Servidor en http://localhost:3000");
});
