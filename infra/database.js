import { Client } from "pg";

function parseBoolean(value) {
  return ["1", "true", "yes", "on"].includes(String(value).toLowerCase());
}

function getSslConfig(sslmode) {
  const sslFlag = process.env.DATABASE_SSL ?? process.env.POSTGRES_SSL;

  if (sslFlag !== undefined) {
    return parseBoolean(sslFlag) ? { rejectUnauthorized: false } : false;
  }

  if (sslmode === "disable") return false;
  if (sslmode === "verify-ca" || sslmode === "verify-full") {
    return { rejectUnauthorized: true };
  }
  if (sslmode) return { rejectUnauthorized: false };

  return false;
}

function getClientConfig() {
  const connectionString = process.env.DATABASE_URL;

  if (connectionString) {
    const url = new URL(connectionString);
    const sslmode = url.searchParams.get("sslmode");
    url.searchParams.delete("sslmode");

    return {
      connectionString: url.toString(),
      ssl: getSslConfig(sslmode ?? "require"),
    };
  }

  return {
    host: process.env.POSTGRES_HOST,
    port: Number(process.env.POSTGRES_PORT),
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
    ssl: getSslConfig(process.env.POSTGRES_SSLMODE),
  };
}

export async function query(sql, params) {
  const client = new Client(getClientConfig());

  try {
    await client.connect();
    return await client.query(sql, params);
  } finally {
    await client.end();
  }
}
