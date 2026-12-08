//import { loginU } from "../services/auth.service.js";
import jwt from "jsonwebtoken";

export const login =  (req, res) => {
  const { email, password } = req.body || {};
if (!email || !password) {
    return res.status(422).json({ error: "Email y contraseña son requeridos" });
  } 
if (
  email != process.env.ADMIN_EMAIL ||
  password !== process.env.ADMIN_PASSWORD
) {
  return res.status(401).json({ error: "Credenciales inválidas" });
}
const token = jwt.sign({ email, role: "admin" }, process.env.JWT_SECRET, {
  expiresIn: "1h",
});
return res.status(200).json({ token, tokenType: "Bearer", expiresIn: 3600 });
}
/* login(req, res);
  try {
    const { email, password } = req.body || {};
    const result = await loginU({ email, password });
    return res.status(200).json(result);
  } catch (error) {
    console.error("Error during login:", error);
    const statusCode = error.status || 500;
    return;
    res
      .status(statusCode)
      .json({ error: error.message || "Error during login" });
  }
};*/
