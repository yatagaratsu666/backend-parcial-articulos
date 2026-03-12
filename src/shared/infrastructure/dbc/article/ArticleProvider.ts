import env_sqlite from "../../../../../env/.dbc.sqlite.json";
import EnvSqliteInterface from "../../../domain/interfaces/EnvSqliteInterface";

export default class ArticleProvider {

  private readonly env: EnvSqliteInterface;

  constructor() {
    this.env = env_sqlite as EnvSqliteInterface;

    if (!this.env || !this.env.SQLITE_ARTICLE || !this.env.SQLITE_ARTICLE.PATH) {
      throw new Error("❌ Invalid SQLITE_ARTICLE configuration in .dbc.json");
    }
  }

  readonly PATH = (): string => this.env.SQLITE_ARTICLE.PATH;

}