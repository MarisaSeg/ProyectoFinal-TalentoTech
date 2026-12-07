import jwt from "jsonwebtoken";
import { getUserByEmail  } from "../models/users.models.js";

// Función para manejar el inicio de sesión

export const loginU = async ({ email, password }) => {
  // Validar que email y password sean cadenas de texto
  const cleanEmail =
    typeof email === "string" ? email.trim().toLocaleLowerCase() : "";
  const cleanPassword = typeof password === "string" ? password.trim() : "";
  // Validar que email y password no estén vacíos
  if (!cleanEmail || !cleanPassword) {
    const error = new Error("Email y contraseña son requeridos");
    error.status = 400;
    throw error;
  }
  // Validar que el email tenga un formato válido
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(cleanEmail)) {
    const error = new Error("Formato de email inválido");
    error.status = 400;
    throw error;
  }
  // Validar que el password tenga al menos 6 caracteres
  if (cleanPassword.length < 6) {
    const error = new Error("La contraseña debe tener al menos 6 caracteres");
    error.status = 400;
    throw error;
  }
  // Validar credenciales contra las variables de entorno
  const validEmail = (process.env.ADMIN_EMAIL || "").trim().toLocaleLowerCase();
  const validPassword = (process.env.ADMIN_PASSWORD || "").trim();

  if (cleanEmail !== validEmail || cleanPassword !== validPassword) {
    const error = new Error("Credenciales inválidas");
    error.status = 401;
    throw error;
  }

  if (!validEmail || !validPassword) {
    const error = new Error(
      "Credenciales de administrador no configuradas en las variables de entorno",
    );
    error.status = 500;
    throw error;
  }

  const secret = process.env.JWT_SECRET;
  if (!secret) {
    const error = new Error(
      "JWT_SECRET no está definido en las variables de entorno",
    );
    error.status = 500;
    throw error;
  }
  const token = jwt.sign({ email: cleanEmail, role: "admin" }, secret, {
    expiresIn: "1h",
  });
  return { token, tokenType: "Bearer", expiresIn: 3600 };
};
