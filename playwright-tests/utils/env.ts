// Read a required env var or fail fast with a clear (secret-free) message.
export function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

// Short unique suffix so each run creates its own secret name.
export function uniqueSuffix(): string {
  return Date.now().toString(36);
}
