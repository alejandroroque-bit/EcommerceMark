import { readFileSync } from "node:fs";
import { Client } from "pg";
import { hashPassword } from "../src/lib/admin/password";

const [username, password] = process.argv.slice(2);
const conn = process.env.POSTGRES_CONNECTION;

if (!conn || !username || !password) {
  console.error(
    "Uso: POSTGRES_CONNECTION=... pnpm db:create-admin <usuario> <contraseña>"
  );
  process.exit(1);
}

async function main() {
  const schema = readFileSync(
    new URL("../../../supabase/schema.sql", import.meta.url),
    "utf8"
  );
  const client = new Client({ connectionString: conn, ssl: { rejectUnauthorized: false } });
  await client.connect();
  await client.query(schema);
  const hash = hashPassword(password);
  await client.query(
    `insert into public.admins (username, password_hash)
     values ($1, $2)
     on conflict (username) do update set password_hash = excluded.password_hash`,
    [username.trim().toLowerCase(), hash]
  );
  await client.end();
  console.log(`Admin creado/actualizado: ${username.trim().toLowerCase()}`);
}

main().catch((e) => {
  console.error("Error:", e.message ?? e);
  process.exit(1);
});