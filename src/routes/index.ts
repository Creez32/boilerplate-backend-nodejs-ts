import { Router } from "express";
import fs from "fs";
import path from "path";

const router = Router();

// Importa automáticamente todas las rutas dentro de esta carpeta
fs.readdirSync(__dirname).forEach(file => {
  if (file !== "index.ts") {
    import(path.join(__dirname, file)).then(module => {
      if (module.default) {
        router.use(`/${file.replace(".ts", "")}`, module.default);
      }
    });
  }
});

export default router;
