import env_json from "../../../../../env/.dbc.sqlite.json";
import EnvSqliteInterface from "../../../domain/interfaces/EnvSqliteInterface";

export default class SqliteUserProvider {

  private readonly env: EnvSqliteInterface;

  constructor() {
    this.env = env_json as EnvSqliteInterface;

    if (!this.env || !this.env.SQLITE_USERS || !this.env.SQLITE_USERS.PATH) {
      throw new Error("❌ Invalid SQLITE_USERS configuration in .dbc.json");
    }

  }

  readonly PATH = (): string => this.env.SQLITE_USERS.PATH;

}