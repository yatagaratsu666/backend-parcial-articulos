import Favorite from "../../../model/favorite/Favorite";
import NullFavorite from "../../../model/favorite/NullFavorite";

export default interface FavoriteRepositoryPort {
  findAll(): Promise<Favorite[]>;
  findByUserAndArticle(userId: string, articleId: number): Promise<Favorite | NullFavorite>;
  findByUser(userId: string): Promise<Favorite[]>;
  add(favorite: Favorite): Promise<Favorite>;
  remove(userId: string, articleId: number): Promise<boolean>;
}