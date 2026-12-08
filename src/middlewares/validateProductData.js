export const validateProductData = (req, res, next) => {
  const allowed_category = ["perro", "gato"];
  const { name, category, description, price, imageURL } = req.body || {};
  const findImageUrl =
    imageURL || req.body.imageUrl || req.body.imageURL || req.body.image;

  if (!name || typeof name !== "string" || !name.trim()) {
    return res.status(400).json({
      error: "El campo name es obligatorio y debe ser una cadena de texto",
    });
  }
  if (!category || typeof category !== "string") {
    return res.status(400).json({
      error:
        "El campo category es obligatorio y debe ser una cadena de texto, las opciones son perro ó gato por el momento",
    });
  }
  const normalizedCategory = category.trim().toLowerCase();
  if (!allowed_category.includes(normalizedCategory)) {
    return res.status(400).json({
      error: 'Categoría inválida. Solo se permiten "perro" o "gato".',
    });
  }
  if (!description || typeof description !== "string" || !description.trim()) {
    return res.status(400).json({
      error:
        "El campo description es obligatorio y debe ser una cadena de texto",
    });
  }
  if (typeof price !== "number" || price < 0) {
    return res
      .status(400)
      .json({
        error: "El precio es obligatorio y debe ser un número positivo",
      });
  }
  if (
    !findImageUrl ||
    typeof findImageUrl !== "string" ||
    !/^https?:\/\//i.test(findImageUrl)
  ) {
    return res.status(400).json({
      error: "El campo imageUrl es obligatorio y debe ser una url valida",
    });
  }

  req.body.imageUrl = findImageUrl.trim();
  req.body.name = name.trim();
  req.body.category = normalizedCategory;
  req.body.description = description.trim();
  req.body.price = price;
  return next();
};
