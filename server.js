// server.js (modificación mínima respecto al PDF)
const express = require("express");
const bodyParser = require("body-parser");
const routes = require("./routes");

const app = express();
// usa PORT desde environment (Render define PORT), fallback 3000 para local
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());
app.use("/api", routes);

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
