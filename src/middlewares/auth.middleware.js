import jwt from "jsonwebtoken";

export const authenticateToken = (req, res, next) => {
  const authorization = req.headers.authorization;

  if (!authorization?.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Token no proporcionado" });
  }

  const token = authorization.split(" ")[1];

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch (error) {
    console.error("Error al verificar el token:", error);
    return res.status(403).json({ error: "Token inválido o vencido" });
  }
};
