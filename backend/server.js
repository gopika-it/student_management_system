require("dotenv").config();

const cors = require("cors");
const express = require("express");
const studentRoutes = require("./routes/studentRoutes");
const { checkDatabase, closeDatabase } = require("./config/db");

const app = express();
const port = Number(process.env.PORT) || 5000;
const allowedOrigins = (process.env.FRONTEND_ORIGIN || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
        return;
      }
      const error = new Error("Origin is not allowed by CORS.");
      error.statusCode = 403;
      callback(error);
    },
  }),
);
app.use(express.json({ limit: "1mb" }));

app.get("/api/health", async (_req, res) => {
  const database = await checkDatabase();
  const connected = database.status === "connected";
  res.status(connected ? 200 : 503).json({
    status: connected ? "ok" : "degraded",
    database: database.status,
    ...(database.message ? { message: database.message } : {}),
  });
});

app.use("/api/students", studentRoutes);

app.use((req, res) => {
  res.status(404).json({ error: "Route not found." });
});

app.use((error, _req, res, _next) => {
  if (error instanceof SyntaxError && error.status === 400 && "body" in error) {
    res.status(400).json({ error: "Request body must contain valid JSON." });
    return;
  }

  if (error.code === "23505") {
    res.status(409).json({ error: "Register number already exists." });
    return;
  }

  if (error.code === "28P01" || error.code === "28000") {
    res.status(503).json({
      error: "PostgreSQL authentication failed. Verify PGUSER and PGPASSWORD.",
    });
    return;
  }

  if (error.code === "3D000") {
    res.status(503).json({
      error: "Database student_management does not exist. Create it and apply database/schema.sql.",
    });
    return;
  }

  if (
    error.code === "ECONNREFUSED" ||
    error.code === "ECONNRESET" ||
    error.code === "ETIMEDOUT" ||
    error.code === "ENOTFOUND" ||
    (typeof error.code === "string" && error.code.startsWith("08"))
  ) {
    res.status(503).json({ error: "Could not connect to PostgreSQL. Verify the server and PG settings." });
    return;
  }

  if (error.statusCode === 503 && error.code === "DATABASE_NOT_CONFIGURED") {
    res.status(503).json({ error: error.message });
    return;
  }

  console.error("Request failed:", error);
  res.status(error.statusCode || 500).json({
    error: error.statusCode ? error.message : "Internal server error.",
  });
});

const server = app.listen(port, () => {
  console.log(`Student Management API listening on http://localhost:${port}`);
  if (allowedOrigins.length === 0) {
    console.warn("No frontend origins are configured; browser requests will be blocked.");
  }
});

async function shutdown() {
  server.close(async () => {
    try {
      await closeDatabase();
      process.exit(0);
    } catch (error) {
      console.error("Failed to close database pool:", error);
      process.exit(1);
    }
  });
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
