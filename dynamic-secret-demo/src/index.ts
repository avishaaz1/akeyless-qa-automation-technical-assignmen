import path from "node:path";
import dotenv from "dotenv";

// 0. Load the shared .env from the repo root (never commit it).
dotenv.config({ path: path.resolve(__dirname, "../../.env") });

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

// 1. Authenticate with the access key and return a short-lived token.
async function authenticate(): Promise<string> {
  const response = await fetch(`${requireEnv("AKEYLESS_API_URL")}/auth`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      "access-id": requireEnv("AKEYLESS_ACCESS_ID"),
      "access-key": requireEnv("AKEYLESS_ACCESS_KEY"),
      "access-type": "access_key",
    }),
  });

  if (!response.ok) {
    // Status only: never print the request body or the response, they may contain secrets.
    throw new Error(`Authentication failed with HTTP ${response.status}`);
  }

  const data = (await response.json()) as { token: string };
  return data.token;
}

async function main(): Promise<void> {
  // 1. Authenticate
  const token = await authenticate();
  console.log("Authenticated (token received, value not logged).");

  // 2. TODO: create the Postgres dynamic secret producer on the Gateway.
  // 3. TODO: request credentials from the dynamic secret.
  // 4. TODO: connect to Postgres with those credentials and run a simple query.
  // 5. TODO: let the lease expire or revoke it, then confirm the user is gone.
  void token;
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : "Unknown error");
  process.exit(1);
});
