import sqlite3 from "sqlite3";
import { open, Database } from "sqlite";
import ArticleProvider from "./ArticleProvider";

export default class ArticleDBC {

  private static instance: ArticleDBC;
  private readonly provider: ArticleProvider;
  private db!: Database;

  private constructor() {
    this.provider = new ArticleProvider();
  }

  static readonly getInstance = async (): Promise<ArticleDBC> => {
    if (!ArticleDBC.instance) {
      ArticleDBC.instance = new ArticleDBC();
      await ArticleDBC.instance.connect();
    }
    return ArticleDBC.instance;
  };

  private readonly connect = async () => {
    this.db = await open({
      filename: this.provider.PATH(),
      driver: sqlite3.Database
    });
  };

  readonly getAllArticles = async () => {
    return await this.db.all("SELECT * FROM articles");
  };

  readonly findArticleById = async (id: number) => {
    return await this.db.get(
      "SELECT * FROM articles WHERE id = ?",
      [id]
    );
  };

}