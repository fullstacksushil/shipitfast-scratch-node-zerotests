import postgres from 'postgres';

// Trust auth on a throwaway database: the URL carries no password.
export const databaseUrl = process.env.DATABASE_URL ?? 'postgres://postgres@127.0.0.1:55441/postgres';

export async function add(a, b) {
  const sql = postgres(databaseUrl);
  try {
    const [row] = await sql`SELECT ${a}::int + ${b}::int AS sum`;
    return row.sum;
  } finally {
    await sql.end();
  }
}
