import sqlite3 from "sqlite3";
import { open, Database } from "sqlite";
import SqliteFavoriteProvider from "./FavoriteProvider";

export default class FavoriteDBC {

  private static instance: FavoriteDBC;

  private readonly provider: SqliteFavoriteProvider;
  private db!: Database;

  private constructor() {
    this.provider = new SqliteFavoriteProvider();
  }

  static readonly getInstance = async (): Promise<FavoriteDBC> => {
    if (!FavoriteDBC.instance) {
      const dbc = new FavoriteDBC();
      await dbc.connect();
      FavoriteDBC.instance = dbc;
    }
    return FavoriteDBC.instance;
  };

  private readonly connect = async () => {
    this.db = await open({
      filename: this.provider.PATH(),
      driver: sqlite3.Database
    });
  };

  readonly getAllFavorites = async () => {
    const favorites = await this.db.all(`SELECT * FROM favorites`);
    return favorites;
  };

  readonly getFavoritesByUser = async (userId: string) => {
    const favorites = await this.db.all(
      `SELECT * FROM favorites WHERE user_id = ?`,
      [userId]
    );
    return favorites;
  };

  readonly getFavoriteByUserAndArticle = async (userId: string, articleId: number) => {
    const favorite = await this.db.get(
      `SELECT * FROM favorites WHERE user_id = ? AND article_id = ?`,
      [userId, articleId]
    );
    return favorite ?? null;
  };

  readonly addFavorite = async (favorite: { user_id: string; article_id: number; names: string; surnames: string; }) => {
    await this.db.run(
      `INSERT INTO favorites (user_id, article_id, names, surnames) VALUES (?, ?, ?, ?)`,
      [favorite.user_id, favorite.article_id, favorite.names, favorite.surnames]
    );
  };

  readonly removeFavorite = async (userId: string, articleId: number) => {
    const result = await this.db.run(
      `DELETE FROM favorites WHERE user_id = ? AND article_id = ?`,
      [userId, articleId]
    );
    return result.changes ? result.changes > 0 : false;
  };
}