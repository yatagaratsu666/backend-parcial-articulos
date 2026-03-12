import sqlite3 from "sqlite3";
import { open, Database } from "sqlite";
import SqliteUserProvider from "./UserProvider";

export default class SqliteUserDBC {

  private static instance: SqliteUserDBC;

  private readonly provider: SqliteUserProvider;
  private db!: Database;

  private constructor() {
    this.provider = new SqliteUserProvider();
  }

  static readonly getInstance = async (): Promise<SqliteUserDBC> => {

    if (!SqliteUserDBC.instance) {

      const dbc = new SqliteUserDBC();
      await dbc.connect();

      SqliteUserDBC.instance = dbc;

    }

    return SqliteUserDBC.instance;

  };

  private readonly connect = async () => {

    this.db = await open({
      filename: this.provider.PATH(),
      driver: sqlite3.Database
    });

  };

  readonly getAllUsers = async () => {

    const users = await this.db.all(`SELECT * FROM users`);
    return users;

  };

  readonly findUserById = async (id: string) => {

    const user = await this.db.get(
      `SELECT * FROM users WHERE id = ?`,
      [id]
    );

    return user ?? null;

  };

  readonly findUserByEmail = async (email: string) => {

    const user = await this.db.get(
      `SELECT * FROM users WHERE email = ?`,
      [email]
    );

    return user ?? null;

  };

}