import { Client } from "pg";
import { expect, inject, test } from "vitest";

function createDatabaseClient() {
  return new Client({
    host: process.env.POSTGRES_HOST,
    port: Number(process.env.POSTGRES_PORT),
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
  });
}

test("GET /api/v1/status responde com sucesso", async () => {
  const response = await fetch(`${inject("baseUrl")}/api/v1/status`, {
    signal: AbortSignal.timeout(25000),
  });

  await response.body?.cancel();
});

test("GET /api/v1/status retorna data/hora e status do banco de dados", async () => {
  const beforeRequest = Date.now();
  const response = await fetch(`${inject("baseUrl")}/api/v1/status`, {
    signal: AbortSignal.timeout(25000),
  });
  const afterRequest = Date.now();

  expect(response.status).toBe(200);
  expect(response.headers.get("content-type")).toMatch(/application\/json/);

  const body = await response.json();
  const updatedAt = new Date(body.updated_at).getTime();

  expect(updatedAt).toBeGreaterThanOrEqual(beforeRequest);
  expect(updatedAt).toBeLessThanOrEqual(afterRequest);

  expect(typeof body.dependencies.database.version).toBe("string");
  expect(body.dependencies.database.version).toMatch(/^19\.0/);
  expect(Number.isInteger(body.dependencies.database.max_connections)).toBe(
    true,
  );
  expect(body.dependencies.database.max_connections).toBeGreaterThan(0);
  expect(Number.isInteger(body.dependencies.database.opened_connections)).toBe(
    true,
  );
  expect(body.dependencies.database.opened_connections).toBeGreaterThanOrEqual(
    1,
  );
});

test("GET /api/v1/status reflete os dados reais do banco de dados", async () => {
  const database = createDatabaseClient();
  await database.connect();

  try {
    const response = await fetch(`${inject("baseUrl")}/api/v1/status`, {
      signal: AbortSignal.timeout(25000),
    });
    const body = await response.json();

    const versionResult = await database.query("SHOW server_version;");
    const maxConnectionsResult = await database.query("SHOW max_connections;");
    const openedConnectionsResult = await database.query(
      "SELECT count(*)::int AS opened_connections FROM pg_stat_activity WHERE datname = current_database();",
    );

    expect(body.dependencies.database.version).toBe(
      versionResult.rows[0].server_version,
    );
    expect(body.dependencies.database.max_connections).toBe(
      Number(maxConnectionsResult.rows[0].max_connections),
    );
    expect(
      body.dependencies.database.opened_connections,
    ).toBeGreaterThanOrEqual(
      openedConnectionsResult.rows[0].opened_connections + 1,
    );
  } finally {
    await database.end();
  }
});
