import { Router } from "express";
import { getAllProducts } from "../models/products.model.js";
const router = Router();
router.get("/", getAllProducts);

/*
router.get("/alimentos", async (req, res) => {
    try {
        const alimentos = await getAllAlimentos();
        res.status(200).json(alimentos);
    } catch (error) {
        console.error("Error fetching alimentos:", error);
        res.status(500).json({ error: "Error al obtener alimentos" });
    }
});*/

export default router;
