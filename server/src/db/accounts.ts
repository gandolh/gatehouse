import { mkdirSync } from "node:fs";
import { join } from "node:path";
import Database from "better-sqlite3";
import { createAccounts, createSqliteStore, type Accounts } from "../../vendor/ward/ward-auth.js";

const DATABASE_FILE = "gatehouse.sqlite";

export interface AccountsDb {
  accounts: Accounts;
  close(): void;
}

export function openAccounts(dataDir: string): AccountsDb {
  mkdirSync(dataDir, { recursive: true });
  const db = new Database(join(dataDir, DATABASE_FILE));
  db.pragma("journal_mode = WAL");
  db.pragma("foreign_keys = ON");
  return { accounts: createAccounts({ store: createSqliteStore(db) }), close: () => db.close() };
}
