// Aplica as migrações db/*.sql no banco de DATABASE_URL (o app faz isto sozinho ao subir).
// Útil para preparar o banco antes da 1ª publicação: DATABASE_URL=<wine_dono> node scripts/migrar.mjs
import { migrar } from "../server/banco.mjs";
console.log(`${await migrar(process.env.DATABASE_URL)} migração(ões) nova(s)`);
