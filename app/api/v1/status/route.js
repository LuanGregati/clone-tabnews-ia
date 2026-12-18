import { NextResponse } from "next/server";
import { query } from "../../../../infra/database";

export const dynamic = "force-dynamic";

async function getDatabaseStatus() {
  const versionResult = await query("SHOW server_version;");
  const maxConnectionsResult = await query("SHOW max_connections;");
  const openedConnectionsResult = await query(
    "SELECT count(*)::int AS opened_connections FROM pg_stat_activity WHERE datname = current_database();",
  );

  return {
    version: versionResult.rows[0].server_version,
    max_connections: Number(maxConnectionsResult.rows[0].max_connections),
    opened_connections: openedConnectionsResult.rows[0].opened_connections,
  };
}

export async function GET() {
  try {
    const database = await getDatabaseStatus();

    return NextResponse.json({
      updated_at: new Date().toISOString(),
      dependencies: {
        database,
      },
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Não foi possível obter o status do banco de dados." },
      { status: 500 },
    );
  }
}
