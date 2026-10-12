// Node 24 supplies SQLite; the repository's existing Node 20 types do not.
// This small test-only declaration avoids changing application dependencies.
declare module "node:sqlite" {
  type Value = string | number | Uint8Array | null;
  export class DatabaseSync {
    constructor(filename: string);
    exec(sql: string): void;
    prepare(sql: string): {
      run(...values: Value[]): { changes: number | bigint };
      get(...values: Value[]): Record<string, unknown> | undefined;
      all(...values: Value[]): Record<string, unknown>[];
    };
    close(): void;
  }
}
