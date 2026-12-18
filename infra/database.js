import { Client } from "pg";

function getClientConfig() {
  return {
    host: process.env.POSTGRES_HOST,
    port: Number(process.env.POSTGRES_PORT),
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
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
