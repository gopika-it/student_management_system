const { Pool } = require("pg");

const requiredDatabaseSettings = ["PGHOST", "PGDATABASE", "PGUSER", "PGPASSWORD"];
const missingDatabaseSettings = requiredDatabaseSettings.filter(
  (setting) => !process.env[setting],
);
const databaseConfigured = missingDatabaseSettings.length === 0;

const pool = databaseConfigured
  ? new Pool({
      host: process.env.PGHOST,
      port: Number(process.env.PGPORT) || 5432,
      database: process.env.PGDATABASE,
      user: process.env.PGUSER,
      password: process.env.PGPASSWORD,
      connectionTimeoutMillis: 5000,
    })
  : null;

if (pool) {
  pool.on("error", (error) => {
    console.error("Unexpected PostgreSQL pool error:", error.message);
  });
}

async function query(text, values) {
  if (!pool) {
    const error = new Error(
      `PostgreSQL is not configured. Set: ${missingDatabaseSettings.join(", ")}.`,
    );
    error.statusCode = 503;
    error.code = "DATABASE_NOT_CONFIGURED";
    throw error;
  }

  return pool.query(text, values);
}

async function checkDatabase() {
  if (!pool) return { status: "not_configured", message: `Set: ${missingDatabaseSettings.join(", ")}.` };

  try {
    await pool.query("SELECT 1");
    return { status: "connected" };
  } catch (error) {
    console.error("Database health check failed:", error.message);
    return { status: "unavailable" };
  }
}

async function closeDatabase() {
  if (pool) await pool.end();
}

module.exports = { checkDatabase, closeDatabase, query };
