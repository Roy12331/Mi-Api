// routes.js
const express = require("express");
const jwt = require("jsonwebtoken");
const pool = require("./db");

const router = express.Router();

// Clave para firmar tokens (en producción usar variable de entorno)
const SECRET_KEY = "mi_secreto_ultra_seguro";

// LOGIN -> genera token (versión que valida MD5 en la consulta)
router.post("/login", async (req, res) => {
  const { usuario, password } = req.body;
  if (!usuario || !password) {
    return res.status(400).json({ message: "usuario y password requeridos" });
  }

  try {
    const [rows] = await pool.query(
      "SELECT * FROM usuarios WHERE usuario = ? AND password = MD5(?)",
      [usuario, password]
    );

    if (rows.length === 0) {
      return res.status(401).json({ message: "Usuario o contraseña incorrectos" });
    }

    const user = rows[0];
    const token = jwt.sign({ id: user.id, usuario: user.usuario }, SECRET_KEY, {
      expiresIn: "1h"
    });

    res.json({ message: "Login exitoso", token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error en el servidor" });
  }
});

// Middleware para verificar token
function verifyToken(req, res, next) {
  const authHeader = req.headers["authorization"];
  if (!authHeader) return res.status(403).json({ message: "Token requerido" });

  const token = authHeader.replace("Bearer ", "");
  jwt.verify(token, SECRET_KEY, (err, decoded) => {
    if (err) return res.status(401).json({ message: "Token inválido o expirado" });
    req.user = decoded;
    next();
  });
}

// Ruta protegida: profile
router.get("/profile", verifyToken, async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT id, usuario FROM usuarios WHERE id = ?", [req.user.id]);
    if (rows.length === 0) return res.status(404).json({ message: "Usuario no encontrado" });
    res.json({ message: "Acceso autorizado", user: rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error al obtener datos" });
  }
});

module.exports = router;
