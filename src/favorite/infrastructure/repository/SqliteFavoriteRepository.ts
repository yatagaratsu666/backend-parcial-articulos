import FavoriteDBC from "../../../shared/infrastructure/dbc/favorite/FavoriteDBC";
import Favorite from "../../domain/model/favorite/Favorite";
import NullFavorite from "../../domain/model/favorite/NullFavorite";
import FavoriteRepositoryPort from "../../domain/port/driven/adapter/FavoriteRepositoryPort";

export default class SqliteFavoriteRepository implements FavoriteRepositoryPort {

  constructor(private readonly favoriteDBC: FavoriteDBC) {}

  readonly findAll = async (): Promise<Favorite[]> => {
    const favoritesData = await this.favoriteDBC.getAllFavorites();

    return favoritesData.map((f: any) => new Favorite({
      userId: f.user_id,
      articleId: f.article_id,
      names: f.names,
      surnames: f.surnames
    }));
  };

  readonly findByUser = async (userId: string): Promise<Favorite[]> => {
    const favoritesData = await this.favoriteDBC.getFavoritesByUser(userId);

    return favoritesData.map((f: any) => new Favorite({
      userId: f.user_id,
      articleId: f.article_id,
      names: f.names,
      surnames: f.surnames
    }));
  };

  readonly findByUserAndArticle = async (userId: string, articleId: number): Promise<Favorite | NullFavorite> => {
    const favoriteData = await this.favoriteDBC.getFavoriteByUserAndArticle(userId, articleId);

    if (!favoriteData) {
      return new NullFavorite();
    }

    return new Favorite({
      userId: favoriteData.user_id,
      articleId: favoriteData.article_id,
      names: favoriteData.names,
      surnames: favoriteData.surnames
    });
  };

  readonly add = async (favorite: Favorite): Promise<Favorite> => {
    await this.favoriteDBC.addFavorite({
      user_id: favorite.getUserId(),
      article_id: favorite.getArticleId(),
      names: favorite.getNames(),
      surnames: favorite.getSurname()
    });

    return favorite;
  };

  readonly remove = async (userId: string, articleId: number): Promise<boolean> => {
    return await this.favoriteDBC.removeFavorite(userId, articleId);
  };
}