import AbstractFavoriteRouter from "../../../../domain/api/AbstractFavoriteRouter";
import FavoriteRouter from "../router/FavoriteRouter";
import FavoriteController from "../controller/FavoriteController";

import FavoriteUseCase from "../../../../application/usecase/FavoriteUseCase";
import SqliteFavoriteRepository from "../../../repository/SqliteFavoriteRepository";

import FavoriteDBC from "../../../../../shared/infrastructure/dbc/favorite/FavoriteDBC";
import ArticleUseCase from "../../../../../article/application/usecase/ArticleUseCase";
import SqliteArticleRepository from "../../../../../article/infrastructure/repository/SqliteArticleRepository";
import ArticleDBC from "../../../../../shared/infrastructure/dbc/article/ArticleDBC";
import User from "../../../../../auth/domain/model/user/User";
import JsonUserRepository from "../../../../../auth/infrastructure/repository/JsonUserRepository";
import SqliteUserDBC from "../../../../../shared/infrastructure/dbc/users/UserDBC";

export default class FavoriteRouterFactory {

  static readonly create = async (): Promise<AbstractFavoriteRouter> => {

    // Obtener instancia del DBC (SQLite)
    const favoriteDBC = await FavoriteDBC.getInstance();

    // Repositorio
    const favoriteRepository = new SqliteFavoriteRepository(favoriteDBC);

    const articleUseCase = new ArticleUseCase(new SqliteArticleRepository(await ArticleDBC.getInstance()));

    const userRepository = new JsonUserRepository(await SqliteUserDBC.getInstance()); // 🔹 Repositorio de usuarios

    // Caso de uso
    const favoriteUseCase = new FavoriteUseCase(favoriteRepository, articleUseCase, userRepository);

    // Controlador
    const favoriteController = new FavoriteController(favoriteUseCase);

    // Router
    const favoriteRouter = new FavoriteRouter(favoriteController);

    return favoriteRouter;
  };
}