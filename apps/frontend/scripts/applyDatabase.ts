import { Client } from "pg";
import { readFileSync } from "node:fs";
import path from "node:path";

const conn = process.env.POSTGRES_CONNECTION;
if (!conn) {
  console.error(
    "Falta la variable POSTGRES_CONNECTION.\n" +
      'Ej: $env:POSTGRES_CONNECTION="postgresql://postgres:PASSWORD@db.qcyjugucejzhawzhvxbw.supabase.co:5432/postgres"'
  );
  process.exit(1);
}

const schemaSql = readFileSync(path.resolve(__dirname, "../../../supabase/schema.sql"), "utf8");
const seedSql = readFileSync(path.resolve(__dirname, "../../../supabase/seed.sql"), "utf8");

async function main() {
  const client = new Client({
    connectionString: conn,
    ssl: { rejectUnauthorized: false },
  });
  await client.connect();
  console.log("Conectado a Supabase. Aplicando schema...");
  await client.query(schemaSql);
  console.log("Schema OK. Aplicando seed...");
  await client.query(seedSql);
  await client.end();
  console.log("Listo: schema + seed aplicados correctamente.");
}

main().catch((e) => {
  console.error("Error al aplicar:", e.message ?? e);
  process.exit(1);
});