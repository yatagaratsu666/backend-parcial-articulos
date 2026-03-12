import Favorite from "../../../model/favorite/Favorite";
import NullFavorite from "../../../model/favorite/NullFavorite";

export default interface FavoriteUseCasePort {
  getAll(): Promise<Favorite[]>;
  getByUser(userId: string): Promise<Favorite[]>;
  add(userId: string, articleId: number): Promise<Favorite | NullFavorite>;
  remove(userId: string, articleId: number): Promise<boolean>;
}